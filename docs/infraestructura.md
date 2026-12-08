# Infraestructura de GPC Training

Este documento explica cómo se divide la infraestructura de la plataforma y compara dos ideas para mantener actualizada la información que viene de Codeforces.

## 1. Visión general

La plataforma combina tres tipos de información:

- **De Codeforces:** problemas, envíos, rating, rango y contests de cada miembro.
- **Propia:** cuentas, ciclos, niveles, contenido de Guía y Roadmap, problema del día, anuncios, logros, Cuaderno y Panel del profesor.
- **Combinada:** lo que mezcla ambas, como el ranking, las rachas, los días activos, las estadísticas y la Actividad del grupo.

Para que cada parte se pueda mantener por separado, la plataforma se divide en **servicios independientes**, cada uno en su propio contenedor:

```mermaid
flowchart LR
    U[Navegador] --> P[Proxy]
    P --> F[Frontend]
    P --> C[Core]
    P --> PR[Práctica<br/>Duelo y Simulación]
    C --> DB[(PostgreSQL)]
    PR --> DB
    S[CF Sync] --> DB
    PR -- verificaciones --> S
    C -- actualizaciones --> S
    S -- única conexión --> CF[API de Codeforces]
```

Todos los contenedores corren juntos con Docker Compose. Cada uno se puede reiniciar o actualizar sin detener a los demás.

## 2. Servicios

| Servicio | Qué hace | Datos que le pertenecen | ¿Habla con Codeforces? | Si se cae… |
|---|---|---|---|---|
| **Proxy** | Recibe todo el tráfico, da HTTPS y lo reparte a cada servicio | — | No | La plataforma no responde |
| **Frontend** | Sirve las páginas, que son las del prototipo | — | No | La plataforma no responde |
| **Core** | Cuentas, ciclos, niveles, contenido, problema del día, anuncios, logros, Cuaderno, Panel. También calcula lo combinado: ranking, rachas, días activos, estadísticas y Actividad del grupo | Base `core` | No, lee la copia de CF Sync | La plataforma no funciona |
| **CF Sync** | Mantiene una copia de la información de Codeforces que nos importa | Base `cf` | **Sí, es el único** | Todo sigue funcionando con los últimos datos guardados, indicando su antigüedad |
| **Práctica** | Duelo y Simulación: salas, rondas, contests, marcadores e historial | Base `practica` | No, pide las verificaciones a CF Sync | Solo Duelo y Simulación muestran "no disponible" |

## 3. Datos

- Un solo servidor de **PostgreSQL** con **una base por servicio**: `core`, `cf` y `practica`.
- **Cada servicio escribe solo en su propia base.** Los demás pueden leerla, pero no modificarla. Por ejemplo, Core lee la base `cf` para calcular el ranking uniendo los envíos de Codeforces con los días activos.
- Se eligió una base relacional porque casi todo está relacionado: miembros, niveles, ciclos, promociones que se pueden revertir y un ranking que une datos de Codeforces con datos propios. Las fichas del Cuaderno se guardan como `jsonb`.
- El Cuaderno vive en Core. Exportar genera el `.json` desde la base, e importar lo valida en el servidor antes de combinarlo o reemplazar el contenido.
- **Respaldos:** una copia diaria de la base se guarda fuera del servidor y se conservan las últimas 30. Si el servidor falla, se restaura en otro.

## 4. Comunicación entre servicios

- **Navegador → servicios:** peticiones HTTP a través del proxy. Duelo usa además WebSocket para avisar en vivo a ambos jugadores: el rival se unió, aceptó las reglas, alguien ganó la ronda.
- **Servicio → servicio, en el momento:** Práctica y Core piden a CF Sync verificaciones o actualizaciones de un miembro, por ejemplo "¿este jugador tiene AC en este problema?".
- **Servicio → servicio, en segundo plano:** con **eventos** guardados en una tabla de trabajos en PostgreSQL. Por ejemplo:
  - CF Sync registra "el miembro X obtuvo AC en el problema Y", y Core actualiza el ranking, las rachas y los logros automáticos.
  - Práctica registra "terminó una simulación con 2 problemas sin resolver", y Core los agrega al Cuaderno para el upsolving.
- **Sesión:** Core inicia la sesión y los demás servicios solo validan el token, sin guardar cuentas propias.

## 5. Tareas programadas

Para que nada dependa de que una tarea se ejecute a tiempo, casi todo se calcula a partir de la fecha en el momento en que se consulta:

- qué ciclo está vigente;
- si una contraseña temporal ya caducó;
- si un anuncio está visible.

Solo quedan dos tareas programadas:

1. **El bucle de sincronización** de CF Sync (ver la sección 7).
2. **El problema del día a medianoche**, si el profesor no eligió uno (Core).

## 6. Disponibilidad por módulo

| Nivel | Módulos | Qué se espera |
|---|---|---|
| **Crítico** | Entrar y registro, Guía, Roadmap, problema del día, Cuaderno, Panel | Debe estar siempre disponible |
| **Puede estar desactualizado** | Todo lo que viene de Codeforces: ranking, rachas, estadísticas, perfil, Actividad del grupo | Funciona con los datos guardados e indica cuándo se actualizaron |
| **Puede caerse** | Duelo y Simulación | El resto de la plataforma sigue funcionando |

## 7. Sincronización con Codeforces

### Restricciones

- Codeforces **no avisa** cuando hay cambios (no tiene webhooks), así que hay que consultarle.
- Su API permite **una llamada cada 2 segundos**, unas 30 por minuto, para toda la plataforma.
- Los envíos se piden **de un miembro por llamada** (`user.status`). El rating y el rango de **todos los miembros** caben en una sola llamada (`user.info`).

Por eso CF Sync es el único que llama a Codeforces y ordena las llamadas en una **cola con prioridades**:

1. Verificaciones de Duelo.
2. Verificaciones de Simulación.
3. Actualizaciones pedidas al abrir un perfil o una comparación.
4. Sincronización de rutina.

Cada respuesta de Codeforces se guarda en la copia. Si a un envío ya lo tenemos, guardarlo otra vez no cambia nada.

### Idea 1: sincronización bajo demanda

Se consulta a Codeforces solo cuando alguien necesita los datos:

- **Envíos incrementales:** de cada miembro se piden solo los envíos posteriores al último que ya tenemos.
- **Ratings y contests:** se obtienen cuando alguien abre la vista donde se muestran.
- **Duelo y Simulación:** solo se consulta a los jugadores involucrados, antes de elegir los problemas y en cada verificación.

### Idea 2: sincronización adaptativa en segundo plano

Además de lo anterior, CF Sync mantiene la copia al día por su cuenta, consultando más seguido a quien es más probable que haya cambiado:

| Estado del miembro | Se sincroniza cada |
|---|---|
| Está usando la plataforma ahora (según su sesión) | ~1 minuto |
| Hizo un envío en la última hora | ~3 minutos |
| Estuvo activo hoy | ~10 minutos |
| Inactivo | ~15 minutos |

- La señal sale de **nuestros propios datos**. No se usa la "última conexión" de Codeforces porque no se actualiza de forma confiable.
- **Ratings:** una llamada `user.info` para todos cada 5 minutos. Si el rating de alguien cambió, se pide su historial de contests (`user.rating`).
- **Al consultar:** el perfil o la comparación muestran al instante lo guardado, piden una actualización en segundo plano y la página se actualiza sola al llegar los datos.
- **Fallas de Codeforces:** los reintentos esperan cada vez más. Si hay varios errores seguidos, la sincronización se pausa un tiempo y la página indica que Codeforces no responde.
- **Contests:** una vez por hora se revisa cuándo terminan los contests, para consultar los ratings más seguido hasta que se publiquen.
- **Una vez al día:** se actualiza la lista de problemas (`problemset.problems`) y se hace una revisión completa de cada miembro, por si algo se perdió.
- **Monitoreo:** un endpoint `/health` indica si los datos están demasiado desactualizados, y un monitor externo avisa si eso pasa.

### Lo que tienen en común: Duelo y Simulación

En los juegos, ambas ideas funcionan igual:

- se consulta solo a los jugadores involucrados;
- se actualizan antes de elegir los problemas, para no elegir uno que acaban de resolver;
- cada verificación es una llamada, con 30 segundos de espera entre verificaciones;
- se usa la **hora del envío en Codeforces**, no la hora del clic. En Duelo gana la ronda quien envió primero el AC, por eso al verificar a un jugador también se revisa al rival. En Simulación, el tiempo del AC es la hora del envío menos la hora de inicio.
- si Codeforces deja de responder durante un duelo, el temporizador de la ronda se pausa hasta que vuelva, y ambos jugadores lo ven. En Simulación el reloj sigue corriendo, porque al volver Codeforces los envíos se cuentan por su hora y no se pierde nada.

### Diferencias

| | **Idea 1: bajo demanda** | **Idea 2: adaptativa en segundo plano** |
|---|---|---|
| Duelo y Simulación | Igual | Igual |
| Perfil propio y comparación | Se actualizan al abrirlos | Igual, y además se muestran al instante |
| **Ranking** (todos los miembros en una pantalla) | Quien resuelve problemas sin que nadie abra su perfil se queda atrasado. Actualizar a todos al abrir el ranking son 50 llamadas, unos 100 segundos de espera | Siempre al día y abre al instante |
| **Actividad del grupo** | Lo mismo: la primera vez que el profesor la abre debe esperar por todos | Al instante |
| Rating después de un contest | Solo cuando alguien lo mira | En pocos minutos |
| Logros automáticos y avisos | Llegan tarde, cuando el miembro entra | Llegan en pocos minutos |
| Rachas | Se reconstruyen bien al llegar los datos, porque cada envío tiene su hora | Igual |
| Llamadas usadas | Menos | Más, pero dentro del límite (cerca de un tercio en el peor momento) |
| Complejidad | Menor | Un bucle más, con una próxima sincronización por miembro |

### Conclusión

La debilidad de la Idea 1 es el **ranking**: es el centro de la plataforma, muestra a todos a la vez y estaría siempre parcialmente desactualizado. La propuesta es **combinar ambas**:

- de la Idea 1, las reglas para juegos y perfiles: bajo demanda, incremental y solo con los involucrados;
- de la Idea 2, una sincronización ligera en segundo plano para que el ranking, la Actividad del grupo y los logros estén listos sin que nadie tenga que abrirlos.

Con eso, la información de Codeforces tendría a lo sumo **~1 minuto** de antigüedad para quien está usando la plataforma, **15 minutos** para los inactivos, y se actualizaría **al instante** al abrir un perfil o una comparación.

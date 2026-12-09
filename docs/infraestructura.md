# Infraestructura de GPC Training

Este documento explica cómo se divide la infraestructura de la plataforma y compara dos ideas para mantener actualizada la información que viene de Codeforces.

## 1. Visión general

La plataforma combina tres tipos de información:

- **De Codeforces:** problemas, envíos, rating, rango y contests de cada miembro.
- **Propia:** cuentas, ciclos, niveles, contenido de Guía y Roadmap, problema del día, anuncios, logros, Cuaderno y Panel del profesor.
- **Combinada:** lo que mezcla ambas, como el ranking, las rachas, los días activos, las estadísticas y la Actividad del grupo.

Para 50 miembros, separar todo en servicios da más trabajo del que ahorra. Por eso la plataforma es un **monolito modular**: una sola aplicación dividida en módulos, más **CF Sync como proceso aparte**, porque es lo único que conviene aislar (tiene su propio bucle y su propio límite de llamadas).

```mermaid
flowchart LR
    U[Navegador] --> P[Caddy<br/>HTTPS y páginas]
    P --> A[Aplicación GPC<br/>módulos Core y Práctica]
    A --> DB[(PostgreSQL<br/>esquemas core, practica, cf)]
    S[CF Sync] --> DB
    A -- pedidos y eventos --> DB
    S -- única conexión --> CF[API de Codeforces]
```

Todo corre en un solo servidor con Docker Compose, en cuatro contenedores: Caddy, la aplicación, CF Sync y PostgreSQL. La aplicación y CF Sync se reinician o actualizan por separado, y se reinician solos si se detienen por un error.

## 2. Procesos y módulos

| Parte | Qué hace | Datos que le pertenecen | ¿Habla con Codeforces? | Si falla… |
|---|---|---|---|---|
| **Caddy** | Recibe todo el tráfico, da HTTPS y sirve las páginas estáticas | — | No | La plataforma no responde |
| **Aplicación GPC, módulo Core** | Cuentas, sesiones, ciclos, niveles, contenido, problema del día, anuncios, logros, Cuaderno, Panel. También calcula lo combinado: ranking, rachas, días activos, estadísticas y Actividad del grupo | Esquema `core` | No, lee las vistas de `cf` | La plataforma no funciona |
| **Aplicación GPC, módulo Práctica** | Duelo y Simulación: salas, rondas, contests, marcadores e historial | Esquema `practica` | No, pide las verificaciones a CF Sync | Duelo y Simulación muestran "no disponible"; el resto sigue |
| **CF Sync** | Mantiene una copia de la información de Codeforces que nos importa | Esquema `cf` | **Sí, es el único** | Todo sigue funcionando con los últimos datos guardados, indicando su antigüedad |

Si más adelante Duelo crece o da problemas, separarlo es sencillo, porque ya está en su propio módulo y esquema.

## 3. Datos

- Una sola base de **PostgreSQL** con **un esquema por módulo**: `core`, `practica` y `cf`. Así las consultas que cruzan datos, como el ranking, funcionan sin extensiones.
- **Cada módulo escribe solo en su esquema**, con su propio usuario de base de datos.
- Un módulo lee los datos de otro **solo mediante vistas** (por ejemplo `cf.v_envios_ac` o `cf.v_rating_actual`). Las vistas son el contrato: el dueño puede cambiar sus tablas sin romper a los demás.
- Se eligió una base relacional porque casi todo está relacionado: miembros, niveles, ciclos, promociones que se pueden revertir y un ranking que une datos de Codeforces con datos propios. Las fichas del Cuaderno se guardan como `jsonb`.
- El Cuaderno vive en Core. Exportar genera el `.json` desde la base, e importar lo valida en el servidor antes de combinarlo o reemplazar el contenido.
- Las fechas se guardan en UTC y se calculan y muestran en hora de Perú.
- Las fotos de perfil se muestran desde la dirección que entrega Codeforces, sin guardar copia.
- **Respaldos:** una copia diaria de la base se guarda fuera del servidor y se conservan las últimas 30. Si el servidor falla, se restaura en otro.
- **Migraciones:** un solo conjunto, ordenado por módulo, con entornos de desarrollo y producción separados.

## 4. Comunicación

- **Navegador → aplicación:** peticiones HTTP a través de Caddy.
- **En vivo:**
  - **SSE** para el perfil, la comparación y los avisos generales, como "Codeforces no responde".
  - **WebSocket** solo para Duelo: el rival se unió, aceptó las reglas, alguien ganó la ronda, el duelo se pausó.
- **Dentro de la aplicación:** Core y Práctica se llaman directamente, sin HTTP. Por ejemplo, al terminar una simulación, Práctica le pasa a Core los problemas sin resolver para el Cuaderno.
- **Aplicación ↔ CF Sync:** mediante una **tabla de trabajos** en PostgreSQL. Procesar dos veces el mismo trabajo no cambia el resultado.
  - La aplicación pide verificaciones o actualizaciones de un miembro, por ejemplo "¿este jugador tiene AC en este problema?".
  - CF Sync registra eventos como "el miembro X obtuvo AC en el problema Y", y Core actualiza el ranking, las rachas y los logros automáticos.
  - CF Sync publica el **estado de la conexión con Codeforces**, y la aplicación lo muestra en las vistas y pausa los duelos.
- **Sesión:** se guarda en el servidor con un token opaco. Se borra al cerrar sesión, al desactivar la cuenta o al cambiar la contraseña, así que un miembro desactivado deja de entrar al instante.

## 5. Días activos

Un día cuenta como activo cuando el miembro **resuelve un problema en Codeforces** (incluido el problema del día) o **usa la plataforma con su sesión**.

- Core registra el día, en hora de Perú, con la primera petición del miembro en ese día, y con cada problema resuelto que llega de CF Sync.
- Core actualiza la **última actividad** en la plataforma como máximo una vez por minuto. CF Sync la lee mediante una vista para decidir cada cuánto sincronizar a cada miembro (sección 8).

## 6. Tareas programadas

Para que nada dependa de que una tarea se ejecute a tiempo, casi todo se calcula a partir de la fecha en el momento en que se consulta:

- qué ciclo está vigente;
- si una contraseña temporal ya caducó;
- si un anuncio está visible;
- si el problema del día se resolvió antes de medianoche, con la hora del envío en Codeforces.

Las tareas programadas son estas:

| Tarea | Dueño | Frecuencia |
|---|---|---|
| Sincronización adaptativa de envíos | CF Sync | Continua, según la actividad de cada miembro |
| Rating y rango de todos los miembros | CF Sync | Cada 5 minutos |
| Calendario de contests | CF Sync | Cada hora |
| Rating después de un contest | CF Sync | Cada minuto, desde 10 minutos después del final hasta que se publique |
| Lista de problemas y revisión completa de cada miembro | CF Sync | Una vez al día |
| Empezar el ciclo que toca y publicar el problema del día que falte | Aplicación | Cada día a las 00:00 hora de Perú |
| Respaldo de la base | Servidor | Una vez al día |

La tarea de las 00:00 se puede repetir sin aplicar dos veces sus cambios, y se ejecuta al arrancar si no se ejecutó a su hora.

## 7. Disponibilidad por módulo

| Nivel | Módulos | Qué se espera |
|---|---|---|
| **Crítico** | Entrar y registro, Guía, Roadmap, problema del día, Cuaderno, Panel | Debe estar siempre disponible |
| **Puede estar desactualizado** | Todo lo que viene de Codeforces: ranking, rachas, estadísticas, perfil, Actividad del grupo | Funciona con los datos guardados e indica cuándo se actualizaron |
| **Puede fallar** | Duelo y Simulación | El resto de la plataforma sigue funcionando |

## 8. Sincronización con Codeforces

### Restricciones

- Codeforces **no avisa** cuando hay cambios (no tiene webhooks), así que hay que consultarle.
- Su API permite **una llamada cada 2 segundos**, unas 30 por minuto, para toda la plataforma.
- Los envíos se piden **de un miembro por llamada** (`user.status`). El rating y el rango de **todos los miembros** caben en una sola llamada (`user.info`).

Por eso CF Sync es el único que llama a Codeforces y ordena las llamadas en una **cola con prioridades**:

1. Verificaciones de Duelo.
2. Verificación de la cuenta en el registro, porque el usuario espera frente a la pantalla con un token de 5 minutos.
3. Verificaciones de Simulación.
4. Actualizaciones pedidas al abrir un perfil o una comparación.
5. Sincronización de rutina.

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
| Está usando la plataforma ahora (según su última actividad) | ~1 minuto |
| Hizo un envío en la última hora | ~3 minutos |
| Estuvo activo hoy | ~10 minutos |
| Inactivo | ~15 minutos |

- La señal sale de **nuestros propios datos**. No se usa la "última conexión" de Codeforces porque no se actualiza de forma confiable.
- **Ratings:** una llamada `user.info` para todos cada 5 minutos. Si el rating de alguien cambió, se pide su historial de contests (`user.rating`).
- **Al consultar:** el perfil o la comparación muestran al instante lo guardado, piden una actualización en segundo plano y la página se actualiza sola al llegar los datos.
- **Fallas de Codeforces:** los reintentos esperan cada vez más. Si hay varios errores seguidos, la sincronización se pausa un tiempo y la página indica que Codeforces no responde.
- **Contests:** una vez por hora se revisa cuándo terminan los contests. Desde 10 minutos después del final, cuando la API ya está menos saturada, se consultan los ratings cada minuto hasta que se publiquen, con las mismas esperas crecientes si falla.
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

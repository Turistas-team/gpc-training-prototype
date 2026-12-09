# Decisiones sobre los requisitos funcionales

Estas decisiones se tomaron al escribir los requisitos del profesor y al revisar cómo se conectan con los del estudiante. El prototipo es la fuente de verdad. Lo de abajo cubre lo que el prototipo no define o deja incompleto.

## Profesores

Revisado con el prototipo de `2a22fd6` y la revisión del equipo: **ser profesor solo da acceso al Panel**. Por lo demás, el profesor es un miembro como cualquiera (por ejemplo, un Senior que empieza a enseñar a Beginner no pierde nada). Esto reemplaza lo decidido antes, que lo dejaba fuera de la Actividad del grupo y de la gestión de miembros.

- Puede haber **varios profesores**. El rol de profesor se asigna o se quita a la cuenta de un miembro directamente en la base de datos, y basta para ver el Panel.
- El profesor está en el **ranking, la Actividad del grupo y las estadísticas** como cualquier miembro.
- Se gestiona en **Miembros y en las opciones de cada ciclo** como cualquier miembro, incluida la recuperación de su contraseña.
- Al iniciar sesión va al Panel. La barra muestra su handle con el rol "Profesor", y abre su propio perfil desde la barra.
- Cada profesor **solo edita o quita sus propios anuncios** y **solo quita los logros que él entregó**. Todos ven todo, con su autor. El **contenido es compartido**: cualquier profesor edita y publica los borradores.
- **Sin decidir todavía:** si un profesor puede desactivar o eliminar la cuenta de otro profesor (el prototipo lo permite), y si el profesor recibe avisos personales (el prototipo no se los muestra).

## Registro, aceptación y cuentas

- Después de validar su handle de Codeforces, la cuenta queda **pendiente de aceptación**. El estudiante no puede entrar hasta que un profesor la acepte. Al terminar el registro, el sistema le informa que su cuenta está pendiente.
- Se usa siempre el término "pendiente de aceptación". "Verificada" queda reservado para la validación de Codeforces.
- **El profesor asigna el nivel al aceptar** la cuenta y puede cambiarlo después. El estudiante no cambia su nivel. El sistema **sugiere el nivel según el rating** (senior desde 1600, junior desde 1300 y beginner por debajo).
- **Fecha de ingreso:** al aceptar, el profesor elige entre la fecha de aceptación y otra que escribe a mano. Después puede corregirla.
- **Rechazo:** la cuenta se elimina y el correo y el handle quedan libres para un nuevo registro.
- **No hay aviso** al estudiante cuando lo aceptan o lo rechazan.
- **Baja de un miembro:** la cuenta se desactiva. El miembro no puede entrar, sale del ranking, de la Actividad del grupo, de la entrega de logros y de los destinatarios de los anuncios, y su perfil muestra "no encontrado". Sus datos se conservan y el profesor puede reactivarla.
  - Si intenta entrar, el sistema le pide contactar a un profesor.
  - El profesor también puede eliminar definitivamente una cuenta desactivada. Los duelos que jugó siguen en el historial de sus rivales con su handle, sin enlace a su perfil.
- El acceso a Miembros del Panel muestra **cuántas cuentas pendientes y solicitudes de recuperación** hay.

## Recuperación de contraseña

- La solicitud llega a los profesores, y un profesor **genera una contraseña temporal** que caduca a las **24 horas** si no se usa. Se le muestra **una sola vez**, con la hora en que caduca.
- Si la piden para una cuenta pendiente o desactivada, el sistema explica su estado y no avisa a los profesores.
- Al entrar con ella, el estudiante debe cambiarla. Si ya caducó, el sistema la rechaza y pide solicitar la recuperación de nuevo.

## Ciclos

- Hay tres tipos de ciclo: **verano**, **primer ciclo** y **segundo ciclo**. Ya no hay semestres fijos.
- **Un profesor crea cada ciclo** con su tipo, su fecha de inicio y, si quiere, una fecha de fin.
- Los ciclos son **siempre seguidos**. Si el ciclo actual tiene una fecha de fin que aún no llega, el nuevo empieza al día siguiente. Si no la tiene, sigue vigente hasta que empiece el siguiente, y la fecha de inicio del nuevo lo cierra el día anterior.
- Si el ciclo actual **llega a su fecha de fin sin que se haya creado el siguiente, se extiende** hasta que empiece el siguiente. El ranking indica que sigue vigente.
- El ciclo **empieza por su fecha**, sin que nadie lo inicie a mano. Al empezar, se cierra el anterior, se aplican las promociones y desactivaciones elegidas y se reinicia el ranking.
- Al crear un ciclo, el profesor elige una opción para cada miembro activo:
  - **mantener su nivel**, que es la opción por defecto;
  - **promoverlo** al nivel siguiente (de beginner a junior o de junior a senior). Senior no se promueve;
  - **desactivar su cuenta**.
- **Eliminar un ciclo que ya empezó** requiere a dos profesores: uno lo solicita y otro distinto lo aprueba.
  - Lo avanzado en el ciclo eliminado **se suma al ciclo anterior**, que se extiende hasta el inicio del ciclo próximo. Si no hay ciclo próximo, el anterior vuelve a ser el ciclo actual, sin fecha de fin.
  - Las promociones y desactivaciones aplicadas al iniciarlo **se revierten**: cada miembro vuelve al nivel y al estado que tenía antes. Los avisos de nuevo nivel de esas promociones **se quitan** de Anuncios.
  - Los profesores ven las solicitudes pendientes, y el acceso a Ciclos del Panel muestra cuántas hay. Quien pidió la eliminación puede cancelarla mientras siga pendiente.
  - **El primer ciclo no se puede eliminar**, porque no tiene un ciclo anterior al cual sumar su progreso.
- **Ciclo próximo:** hasta que empiece, se pueden editar sus fechas y las opciones de cada miembro, o cancelarlo sin la aprobación de otro profesor. Solo puede haber un ciclo próximo a la vez.
- Los miembros **aceptados después de crear el ciclo próximo** mantienen su nivel por defecto, y se puede cambiar mientras el ciclo no empiece.
- El estudiante **recibe un aviso** en la píldora Anuncios con su nuevo nivel, tanto cuando lo promueven al empezar un ciclo como cuando un profesor le cambia el nivel a mitad del ciclo. El aviso cuenta como nuevo hasta que lo abre y luego desaparece.
- El profesor puede ver la **Actividad del grupo de ciclos anteriores**.
- Los **temas avanzados empiezan vacíos** en cada ciclo nuevo.
- **Ningún logro** depende del ciclo ni se entrega al cerrarlo.

## Ranking y rachas

- El ranking corresponde al ciclo actual. Muestra el tipo de ciclo y los días que faltan para que termine, o indica que no tiene fecha de fin.
- Un miembro **aceptado a mitad del ciclo** cuenta en el ranking general desde su fecha de ingreso.
- Un miembro **reactivado a mitad del ciclo** cuenta en el ranking desde que se reactiva.
- En la **primera semana de un ciclo**, el ranking indica que todavía no hay una semana anterior con la cual comparar.
- Si el profesor **cambia el nivel** de un miembro, en el ranking del nuevo nivel solo cuenta lo que haga desde la fecha del cambio.
- Un **día de racha** es un día con al menos un problema resuelto.
- Un **día activo** es un día en que el miembro **resolvió un problema en Codeforces** (incluido el problema del día) **o usó la plataforma** con su sesión, aunque no haya vuelto a escribir su contraseña.
- El ranking muestra **cuántos puestos** subió o bajó cada miembro, y una nota cuando subió de nivel al empezar el ciclo, ingresó a mitad del ciclo o fue reactivado.

## Actividad del grupo

- **Avance del grupo por tema:** es el promedio del avance de los miembros del nivel en ese tema, es decir, problemas resueltos sobre el total del tema.
- **Tema actual** de cada miembro: el tema del último problema de Guía que resolvió o marcó.
- **Última actividad:** su último día activo.
- Los miembros desactivados que aparecen en períodos pasados se muestran **sin enlace a su perfil**.
- **Períodos pasados**, incluidos los ciclos anteriores: se muestran con los miembros que estaban activos y el nivel que tenían en ese período, aunque hoy estén desactivados. Un miembro desactivado sale solo de los períodos posteriores a su desactivación.

## Contenido

- Partes incompletas del prototipo que pasan a ser requisitos: **agregar, editar, eliminar y reordenar temas** (con nombre e ícono) y **eliminar subtemas**. Ese orden es el que siguen Guía y Roadmap.
- Todo cambio en temas y subtemas **pasa por borrador y publicación**. Los estudiantes solo ven lo publicado.
- Al publicarse la eliminación de un subtema o de un tema, **se pierden las marcas** de los estudiantes y se recalcula su avance en el tema y en el roadmap.
- El profesor elige, para cada nivel, los **temas que planea avanzar en el ciclo** y marca como avanzados los que el grupo termina de ver. Quitar un tema del plan quita su marca.

## Problema del día

- El profesor configura el **rango de rating de cada nivel**.
- En un buscador, el profesor elige uno o más temas, el nivel y el rango de rating. El sistema muestra problemas de Codeforces que **ningún miembro del nivel haya resuelto**, y el profesor elige el problema del día siguiente.
- Si el profesor no marca temas, se usan los **temas avanzados por el nivel en el ciclo**. Si todavía no hay ninguno, se usa el **primer tema del catálogo** del nivel.
- Si el profesor no elige antes de medianoche, **el sistema publica automáticamente** un candidato con esos temas por defecto y dentro del rango del nivel.

## Logros

- Un logro entregado a mano le llega al estudiante como un **aviso en la píldora Anuncios**, con el mensaje del profesor si lo escribió.
  - El aviso cuenta como nuevo hasta que el estudiante lo abre, y luego desaparece.
  - También desaparece si el profesor le quita el logro, y en ese caso el estudiante pierde el logro.
- Un **logro desactivado** se oculta y deja de contar para todos. Si se reactiva, quienes lo tenían lo recuperan.
- La **condición para programar** y el estado en el código de los logros automáticos se mantienen como requisito.

## Infraestructura

Revisado con la revisión del equipo del 9 de diciembre de 2026.

- **Monolito modular:** una aplicación con los módulos **Core** y **Práctica** (Duelo y Simulación juntos), más **CF Sync como proceso aparte**. Todo corre en **un VPS con Docker Compose**: Caddy (HTTPS y páginas estáticas), la aplicación, CF Sync y PostgreSQL. Práctica se puede separar después si hace falta.
- **CF Sync** guarda una copia de la información de Codeforces que nos importa y es el único que llama a la API, una vez cada 2 segundos como máximo.
- **Base de datos:** una sola base de PostgreSQL con **un esquema por módulo** (`core`, `practica`, `cf`), un usuario por módulo que solo escribe en su esquema, y **vistas como contrato** para leer lo de otro módulo. Bases separadas no sirven porque PostgreSQL no las une en una consulta. No se usa MongoDB porque los datos son relacionales.
- **Sesiones guardadas en el servidor**, con un token opaco que se borra al cerrar sesión, al desactivar la cuenta o al cambiar la contraseña. Duran 30 días o hasta cerrarlas.
- **En vivo:** SSE para el perfil, la comparación y los avisos generales; WebSocket solo para Duelo.
- **Tareas programadas:** las de CF Sync, una tarea diaria de la aplicación a las 00:00 hora de Perú (empezar ciclos y publicar el problema del día que falte), que se puede repetir sin efectos dobles y corre al arrancar si se perdió, y el respaldo diario. RF-DIA-03 no necesita tarea: se calcula con la hora del envío.
- **No se usan servicios gratuitos que se duermen** (como el plan gratuito de Render), aunque se mantengan despiertos con UptimeRobot. UptimeRobot se usa como **monitor** del endpoint de salud.
- El **Cuaderno vive en Core**. Exportar genera el `.json` desde la base, e importar lo valida en el servidor antes de combinarlo o reemplazar el contenido.
- **Respaldos:** una copia diaria de la base fuera del servidor, conservando las últimas 30.
- **Operación:** fechas en UTC y calculadas en hora de Perú; fotos de perfil desde la dirección de Codeforces, sin copia; migraciones en un solo conjunto ordenado por módulo; entornos de desarrollo y producción; secretos fuera del repositorio; verificación automática de cada cambio; registro de errores.
- **Inicio de sesión:** se bloquea 15 minutos después de 5 intentos fallidos seguidos (valor propuesto por mí).
- **Front:** lo decide el compañero (está pensando en un framework reactivo). No está en los requisitos.

## Sincronización con Codeforces

- Se combinan dos ideas: **bajo demanda** (incremental, solo los involucrados en juegos y perfiles) y **adaptativa en segundo plano**, para que el ranking, la Actividad del grupo y los logros estén al día sin que nadie los abra.
- Antigüedad máxima de los envíos: **1 minuto** si el miembro usa la plataforma, 3 si hizo un envío en la última hora, 10 si estuvo activo durante el día y **15** en los demás casos. Al abrir un perfil o una comparación se actualiza al instante.
- La verificación de la cuenta en el registro va en la cola justo después de Duelo, porque el usuario espera frente a la pantalla.
- Después de un contest, los ratings se consultan desde 10 minutos después del final, con esperas crecientes si Codeforces falla.
- La actividad se mide con nuestros datos. **No se usa la última conexión de Codeforces**, porque no se actualiza de forma confiable.
- Verificar el AC en un **duelo espera 30 segundos**, igual que en Simulación.
- En Duelo gana la ronda quien **envió primero** el AC según la hora de Codeforces, no quien verificó primero. En Simulación, el tiempo del AC se cuenta hasta la hora del envío.
- Valores por defecto que puse yo sin que se discutieran: pantallas en menos de 2 segundos con 5 usuarios a la vez, y versiones actuales de Chrome, Firefox, Edge y Safari, en computadora y celular.
- Si Codeforces no responde durante un duelo, **el temporizador de la ronda se pausa** hasta que vuelva, y ambos jugadores lo ven. En Simulación el reloj sigue corriendo, porque los envíos se cuentan por su hora.

## General

- **Zona horaria:** todas las fechas y horas se calculan en **hora de Perú (UTC−5)**, incluidos los envíos que llegan de Codeforces. Eso cubre la medianoche del problema del día, los días activos, las rachas, las semanas, los ciclos y los anuncios.

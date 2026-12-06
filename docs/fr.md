# Requisitos funcionales

## Secciones del estudiante

### Pantallas

#### Entrar

- RF-ENT-01: El sistema debe permitir iniciar sesión con el correo o el handle de Codeforces y la contraseña.
- RF-ENT-02: El sistema debe permitir solicitar la recuperación de la contraseña con el correo de la cuenta.
- RF-ENT-03: El sistema debe notificar al profesor o administrador sobre la solicitud de recuperación de contraseña de una cuenta verificada.
- RF-ENT-04: El sistema debe verificar que la solicitud de recuperación de contraseña corresponda a un usuario existente.
- RF-ENT-05: El sistema debe permitir cerrar sesión.
- RF-ENT-06: El sistema debe restringir el acceso a la plataforma a usuarios con sesión iniciada; sin sesión solo debe mostrar las pantallas de inicio de sesión y registro.

#### Crea tu cuenta

- RF-REG-01: El sistema debe permitir crear una cuenta con correo, nombre, apellido y contraseña.
- RF-REG-02: El sistema debe validar que la contraseña tenga al menos 8 caracteres.
- RF-REG-03: El sistema debe verificar que el correo no esté registrado en otra cuenta.
- RF-REG-04: El sistema debe validar que los campos del formulario de registro no estén vacíos.
- RF-REG-05: El sistema debe registrar el handle de Codeforces y vincularlo a la cuenta recién creada.
- RF-REG-06: El sistema debe validar que el handle de Codeforces exista.
- RF-REG-07: El sistema debe validar que el handle de Codeforces no esté vinculado a otra cuenta.
- RF-REG-08: El sistema debe notificar al usuario cuando el handle de Codeforces ingresado exista y esté disponible.
- RF-REG-09: El sistema debe generar un token para validar la propiedad de la cuenta de Codeforces, con una validez máxima de 5 minutos.
- RF-REG-10: El sistema debe detectar un envío con veredicto "Compilation error" en el problema de Codeforces indicado, dentro del tiempo de validez del token, para validar la cuenta.
- RF-REG-11: El sistema debe obtener de Codeforces el rating, el rango, los problemas resueltos y el historial de contests del usuario, y preparar sus temas.
- RF-REG-12: El sistema debe crear la cuenta con el nivel beginner por defecto y permitir cambiarlo manualmente a junior o senior.
- RF-REG-13: El sistema debe validar que el correo tenga un formato válido (usuario@dominio.extensión).
- RF-REG-14: El sistema debe permitir solicitar otro problema de verificación, con un nuevo token, cuando venza el tiempo del token anterior.
- RF-REG-15: El sistema debe permitir cambiar el handle de Codeforces ingresado antes de validar la cuenta.

#### Guía y Práctica

- RF-GUI-01: El sistema debe dividir los temas en los 3 niveles del grupo (beginner, junior y senior).
- RF-GUI-02: El sistema debe dividir cada tema en subtemas.
- RF-GUI-03: El sistema debe registrar los problemas esenciales que el usuario marque manualmente como completados y calcular la proporción de esenciales que ha completado.
- RF-GUI-04: El sistema debe verificar en Codeforces el estado de los problemas de cada subtema.
- RF-GUI-05: El sistema debe registrar los problemas extra que el usuario marque manualmente como completados.
- RF-GUI-06: El sistema debe guardar enlaces a recursos relacionados con cada subtema.
- RF-GUI-07: El sistema debe mostrar el avance de cada tema como problemas resueltos sobre el total, junto con su cantidad de subtemas.
- RF-GUI-08: El sistema debe mostrar la descripción de cada subtema.
- RF-GUI-09: El sistema debe mostrar en cada problema esencial y extra su nombre, plataforma, rating (si tiene) y enlace.

#### Problema del día

- RF-DIA-01: El sistema debe mostrar al estudiante el problema del día de su nivel (beginner, junior o senior), con la fecha, el nombre del problema y el enlace para resolverlo en Codeforces.
- RF-DIA-02: El sistema debe cambiar el problema del día a medianoche y mostrar el tiempo que falta para el siguiente.
- RF-DIA-03: El sistema debe verificar automáticamente en Codeforces si el estudiante obtuvo AC en el problema del día antes de la medianoche.
- RF-DIA-04: El sistema debe calcular la racha actual, la mejor racha y el total de problemas del día resueltos por el estudiante.
- RF-DIA-05: El sistema debe mostrar las últimas 20 semanas, en semanas de lunes a domingo, indicando por cada día si el estudiante resolvió el problema del día y destacando el día actual.
- RF-DIA-06: El sistema debe mostrar los problemas de días anteriores con la fecha, el nombre, si fue resuelto y, si lo fue, el tema del problema.

#### Roadmap

- RF-ROA-01: El sistema debe permitir al estudiante armar un único roadmap con temas del catálogo de Guía de cualquier nivel.
- RF-ROA-02: El sistema debe permitir agregar y quitar temas del roadmap.
- RF-ROA-03: El sistema debe sugerir hasta 5 temas sin terminar del primer nivel que el estudiante aún no completa en Guía, y permitir empezar el roadmap con ellos.
- RF-ROA-04: El sistema debe ordenar los temas del roadmap según el orden del catálogo de Guía, de beginner a senior.
- RF-ROA-05: El sistema debe calcular el avance de cada tema como los problemas esenciales completados (RF-GUI-03) sobre el total de esenciales de sus subtemas, y considerar terminado el tema cuando estén todos completados.
- RF-ROA-06: El sistema debe indicar el tema en curso (el primero sin terminar) con su siguiente subtema y su avance, y permitir continuar directamente en ese subtema.
- RF-ROA-07: El sistema debe mostrar los temas del roadmap con su nivel, cantidad de subtemas, avance y estado (terminado, en curso o pendiente), junto con la cantidad de temas terminados sobre el total.
- RF-ROA-08: El sistema debe representar con una bandera cada tema terminado y el tema en curso.
- RF-ROA-09: El sistema debe indicar cuando el estudiante haya terminado todos los temas de su roadmap y permitir agregar más.

#### Simulación

##### Configuración

- RF-SIM-01: El sistema debe permitir elegir el formato de la simulación: Rápida (3 problemas en 60 minutos), Normal (4 problemas en 120 minutos) o Div. 2 (6 problemas en 120 minutos).
- RF-SIM-02: El sistema debe recomendar como nivel el rating actual del estudiante redondeado a la centena, entre 800 y 2600.
- RF-SIM-03: El sistema debe permitir ajustar el nivel de 100 en 100 entre 800 y 2600, indicando si es el recomendado, más difícil o más fácil.
- RF-SIM-04: El sistema debe calcular el rating de cada problema a partir del nivel elegido según el formato: Rápida (−200, 0, +200), Normal (−200, 0, +100, +300) y Div. 2 (−400, −200, 0, +100, +200, +400).
- RF-SIM-05: El sistema debe permitir elegir como tema "Mixto" o uno o más de los siguientes: búsqueda binaria, grafos, DP, greedy, matemática, strings, estructuras de datos y teoría de números. "Mixto" no se combina con otros temas y se aplica cuando no hay ninguno elegido.
- RF-SIM-06: El sistema debe permitir mostrar u ocultar el rating de los problemas.
- RF-SIM-07: El sistema debe mostrar, antes de crear el contest, la letra y el rating de cada problema.

##### Contest

- RF-SIM-08: El sistema debe seleccionar problemas de Codeforces con el rating y los temas elegidos que el estudiante no haya intentado antes.
- RF-SIM-09: El sistema debe mostrar los problemas del contest sin sus etiquetas (tags), con su nombre, su rating (si está visible) y el enlace a Codeforces.
- RF-SIM-10: El sistema debe permitir cambiar un problema por otro del mismo rating antes de iniciar el contest.
- RF-SIM-11: El sistema debe esperar 15 segundos antes de iniciar el contest y permitir cancelar el inicio durante ese tiempo.
- RF-SIM-12: El sistema debe mostrar el tiempo restante del contest.
- RF-SIM-13: El sistema debe permitir verificar en Codeforces los envíos del estudiante, con una espera de 30 segundos entre verificaciones, e indicar cuándo fue la última verificación.
- RF-SIM-14: El sistema debe mostrar un marcador que indique, por problema, si fue resuelto, la cantidad de intentos fallidos y el tiempo del AC.
- RF-SIM-15: El sistema debe terminar el contest cuando se acabe el tiempo o cuando el estudiante decida terminarlo.

##### Resultados

- RF-SIM-16: El sistema debe mostrar al terminar el contest la cantidad de problemas resueltos sobre el total.
- RF-SIM-17: El sistema debe registrar en el Cuaderno los problemas no resueltos para hacer upsolving.
- RF-SIM-18: El sistema debe guardar los resultados de la simulación para Estadísticas (RF-EST-13).
- RF-SIM-19: El sistema debe permitir crear otra simulación al terminar el contest.

#### Duelo

##### Sala

- RF-DUE-01: El sistema debe permitir crear una sala de duelo eligiendo la cantidad de problemas (3, 5 o 7) y el rango de rating de los problemas.
- RF-DUE-02: El sistema debe mantener el rango de rating con una amplitud de 400 puntos, ajustable de 100 en 100, con un límite inferior entre 800 y 3100.
- RF-DUE-03: El sistema debe establecer 15 minutos por problema y 30 segundos de descanso entre rondas.
- RF-DUE-04: El sistema debe generar un código de sala y un enlace para invitar al rival.
- RF-DUE-05: El sistema debe permitir a cualquier usuario con cuenta unirse a una sala con su código o su enlace.
- RF-DUE-06: El sistema debe permitir cambiar las reglas de la sala mientras el rival no se haya unido.
- RF-DUE-07: El sistema debe mostrar a ambos jugadores con su foto, handle, rango y rating, junto con las reglas del duelo y la confirmación de que el rival las aceptó.
- RF-DUE-08: El sistema debe permitir al creador de la sala iniciar el duelo cuando el rival haya aceptado las reglas.
- RF-DUE-09: El sistema debe seleccionar al azar problemas de Codeforces dentro del rango de rating que ninguno de los dos jugadores haya resuelto antes.

##### Partida

- RF-DUE-10: El sistema debe presentar un problema por ronda, con su nombre, enlace a Codeforces y un temporizador de 15 minutos.
- RF-DUE-11: El sistema debe permitir al jugador verificar en Codeforces si obtuvo AC en el problema de la ronda.
- RF-DUE-12: El sistema debe otorgar el punto de la ronda al primer jugador que obtenga AC, y no otorgarlo a nadie si se acaba el tiempo sin AC.
- RF-DUE-13: El sistema debe mostrar durante el duelo los puntos de cada jugador y el resultado de cada ronda.
- RF-DUE-14: El sistema debe mostrar en el descanso entre rondas quién ganó la ronda y el marcador, y permitir saltar el descanso.
- RF-DUE-15: El sistema debe determinar al ganador por cantidad de puntos y declarar empate cuando ambos tengan los mismos puntos.
- RF-DUE-16: El sistema debe mostrar al finalizar el marcador por problema con, para cada jugador, el tiempo en que obtuvo AC, la cantidad de intentos fallidos y el total de puntos, con enlace a cada problema.
- RF-DUE-17: El sistema debe permitir pedir la revancha con las mismas reglas al terminar el duelo.

##### Historial

- RF-DUE-18: El sistema debe guardar cada duelo con el rival, resultado, marcador, cantidad de problemas, rango de rating y fecha.
- RF-DUE-19: El sistema debe mostrar el historial de duelos del estudiante con el total de victorias, derrotas y empates y, por cada duelo, el rival (foto, handle, rango y rating), resultado, marcador, cantidad de problemas, rango de rating y fecha.
- RF-DUE-20: El sistema debe permitir retar de nuevo a un rival del historial, creando una sala con la misma cantidad de problemas y el mismo rango de rating.
- RF-DUE-21: El sistema debe contar los problemas resueltos en un duelo para el ranking del ciclo como cualquier otro problema resuelto, sin considerar el resultado del duelo.

#### Estadísticas

- RF-EST-01: El sistema debe calcular los días con resoluciones, la cantidad de problemas resueltos y los subtemas trabajados en los últimos 7 días, en el mes actual y en total.
- RF-EST-02: El sistema debe calcular la cantidad máxima y mínima de problemas resueltos en las últimas 20 semanas, además de la cantidad de problemas resueltos cada día.
- RF-EST-03: El sistema debe calcular la cantidad de problemas resueltos por mes.
- RF-EST-04: El sistema debe calcular la cantidad de problemas resueltos por subtema en los 3 niveles de estudio (beginner, junior y senior).
- RF-EST-05: El sistema debe calcular la cantidad de problemas verificados resueltos por subtema.
- RF-EST-06: El sistema debe calcular, para cada nivel, la cantidad de problemas verificados resueltos y el total de problemas verificados.
- RF-EST-07: El sistema debe calcular la cantidad de problemas del día resueltos por mes, junto con la racha actual y la mejor racha del usuario.
- RF-EST-08: El sistema debe calcular la cantidad de duelos según su resultado (victorias, empates y derrotas).
- RF-EST-09: El sistema debe calcular la performance de las simulaciones según el formato.
- RF-EST-10: El sistema debe calcular el promedio de performance de las 10 últimas simulaciones según el formato.
- RF-EST-11: El sistema debe calcular la performance máxima de las simulaciones según el formato.
- RF-EST-12: El sistema debe permitir filtrar la performance por formato (todos, rápida, normal y Div. 2).
- RF-EST-13: El sistema debe guardar la fecha, el formato, el nivel, la cantidad de problemas resueltos, el tiempo y la performance de cada simulación.
- RF-EST-14: El sistema debe calcular la cantidad de rondas ganadas sobre el total de rondas jugadas en duelos.
- RF-EST-15: El sistema debe permitir ver el historial de duelos desde Estadísticas (RF-DUE-19) y retar de nuevo a un rival (RF-DUE-20).

#### Ranking

- RF-RAN-01: El sistema debe ordenar a los miembros según la cantidad de problemas resueltos y de días activos (días en los que iniciaron sesión en la plataforma) durante el ciclo universitario, entre su fecha de inicio y su fecha de fin.
- RF-RAN-02: El sistema debe comparar la posición de cada miembro con la de la semana anterior.
- RF-RAN-03: El sistema debe generar un ranking general y uno por nivel.

#### Logros

- RF-LOG-01: El sistema debe permitir asignar logros de manera manual.
- RF-LOG-02: El sistema debe verificar con Codeforces los logros que dependen de la actividad del usuario en Codeforces.
- RF-LOG-03: El sistema debe clasificar los logros en obtenidos y pendientes.
- RF-LOG-04: El sistema debe otorgar automáticamente los logros que dependen de la actividad en la plataforma (duelos, simulaciones, problema del día, niveles de Guía y ranking).
- RF-LOG-05: El sistema debe mostrar la cantidad de logros obtenidos sobre el total.

#### Perfil

- RF-PER-01: El sistema debe permitir a los miembros del club y al profesor ver el perfil de cualquier miembro a partir de su handle.
- RF-PER-02: El sistema debe mostrar un mensaje de miembro no encontrado cuando el handle no exista o ya no pertenezca al club.
- RF-PER-03: El sistema debe organizar el perfil en dos pestañas: "En el club" y "En Codeforces".

##### Cabecera

- RF-PER-04: El sistema debe mostrar la foto de perfil (o la inicial del handle si no tiene foto), el handle, el rango y el rating actual de Codeforces (RF-GEN-01) y el nivel del miembro en el GPC.
- RF-PER-05: El sistema debe mostrar el puesto del miembro en el ranking de su nivel y en el ranking general del ciclo actual, según RF-RAN-01 y RF-RAN-03.
- RF-PER-06: El sistema debe mostrar la fecha de ingreso del miembro al grupo de estudio, registrada por el profesor.
- RF-PER-07: El sistema debe permitir, desde el perfil de otro miembro, compararse con él y retarlo a duelo.
- RF-PER-08: El sistema debe indicar, en el perfil propio, que es la vista que tienen los demás miembros, sin mostrar las opciones de comparar ni retar a duelo.

##### En el club

- RF-PER-09: El sistema debe calcular, para el ciclo actual, los problemas resueltos, los días activos (días en los que inició sesión en la plataforma), la racha actual de días, la mejor racha y la mejor performance en simulaciones con su formato y fecha.
- RF-PER-10: El sistema debe mostrar la actividad de las últimas 20 semanas (RF-EST-02), considerando solo resoluciones verificadas, junto con la cantidad de días activos del mes actual.
- RF-PER-11: El sistema debe mostrar la cantidad de problemas resueltos por mes durante el ciclo actual (RF-EST-03).
- RF-PER-12: El sistema debe mostrar el avance del miembro en el catálogo de Guía como problemas verificados resueltos sobre el total de cada nivel (RF-EST-06).
- RF-PER-13: El sistema debe mostrar las 4 simulaciones más recientes con fecha, formato, problemas resueltos sobre el total y performance.

##### En Codeforces

- RF-PER-14: El sistema debe obtener de Codeforces el perfil, el historial de rating y los envíos del miembro.
- RF-PER-15: El sistema debe mostrar el rating actual con su rango, la cantidad total de problemas resueltos, los resueltos en el último año, la cantidad de contests con rating y el mejor puesto obtenido en un contest.
- RF-PER-16: El sistema debe mostrar la evolución del rating con la fecha y el rating resultante de cada contest, junto con el rating máximo y su fecha.
- RF-PER-17: El sistema debe calcular la cantidad de problemas resueltos por día durante el último año.
- RF-PER-18: El sistema debe calcular el rating máximo de los problemas resueltos cada día durante el último año.
- RF-PER-19: El sistema debe permitir ver la actividad del último año, organizada en semanas de lunes a domingo, por cantidad de problemas resueltos (RF-PER-17) o por dificultad (RF-PER-18).
- RF-PER-20: El sistema debe calcular la cantidad de problemas resueltos en el último mes, la racha máxima de días histórica, la racha máxima del último año y la racha máxima del último mes.
- RF-PER-21: El sistema debe calcular la cantidad de problemas resueltos agrupados por rating, desde 800 en intervalos de 100.
- RF-PER-22: El sistema debe calcular la cantidad de problemas resueltos por índice (A, B, C, D, E, F y G en adelante).
- RF-PER-23: El sistema debe calcular el rating del problema más difícil resuelto y el rating promedio de los problemas resueltos que tienen rating.
- RF-PER-24: El sistema debe calcular la mayor subida y la mayor caída de rating en un contest, cada una con su fecha.
- RF-PER-25: El sistema debe obtener la fecha del primer AC en Codeforces.
- RF-PER-26: El sistema debe calcular la cantidad de problemas resueltos por etiqueta (tag) de Codeforces, ordenadas de mayor a menor.
- RF-PER-27: El sistema debe calcular la cantidad y el porcentaje de envíos por veredicto (AC, WA, TLE, MLE, RE y CE), el total de envíos y el porcentaje de problemas aceptados al primer intento.
- RF-PER-28: El sistema debe mostrar los últimos 8 contests con fecha, nombre del contest con enlace, puesto, cambio de rating y rating final, junto con un enlace a todos los contests del miembro en Codeforces.
- RF-PER-29: El sistema debe calcular, para cada semana (de lunes a domingo), el rating máximo alcanzado en la semana, los problemas resueltos, los envíos por veredicto (AC, WA, TLE y otros), el problema más difícil resuelto, el rating promedio de los resueltos y la cantidad de contests normales y virtuales.
- RF-PER-30: El sistema debe permitir navegar entre la semana actual y las semanas anteriores, y mostrar un resumen de la semana anterior.
- RF-PER-31: El sistema debe listar los problemas con envíos y sin AC, con el número de contest, la letra y el enlace al problema, incluidos los de gym.
- RF-PER-32: El sistema debe permitir abrir el perfil del miembro en Codeforces.

##### Comparar

- RF-PER-33: El sistema debe mostrar, al comparar dos miembros, la foto, el handle, el rating, el nivel y el puesto general de cada uno.
- RF-PER-34: El sistema debe comparar, para el ciclo actual o el mes actual, los problemas resueltos, los días activos, la racha actual, la mejor racha, la mejor performance y la cantidad de simulaciones de ambos miembros.
- RF-PER-35: El sistema debe mostrar el historial de duelos entre ambos miembros, con el balance de victorias y derrotas y, por cada duelo, el resultado (victoria, empate o derrota), el marcador, la cantidad de problemas, el rating mínimo de los problemas y la fecha.
- RF-PER-36: El sistema debe comparar el avance de ambos miembros en el catálogo de Guía por nivel (problemas verificados resueltos sobre el total).
- RF-PER-37: El sistema debe comparar la performance de las últimas 6 simulaciones de ambos miembros.

#### Cuaderno

- RF-CUA-01: El sistema debe permitir registrar problemas con nombre, juez, enlace, rating, fecha, temas, resultado (Solo, Pista, Editorial o No salió), tiempo, interpretación del enunciado, señal de la solución, idea para resolverlo, errores cometidos y un comentario.
- RF-CUA-02: El sistema debe programar tres repasos por cada problema registrado, contados desde su fecha de registro: al día siguiente (reescribirlo de memoria), a los 7 días (explicarlo) y a los 30 días (resolverlo de cero).
- RF-CUA-03: El sistema debe mostrar los repasos programados para el día actual, los atrasados, los realizados durante la semana, los que se realizarán los próximos 7 días y más adelante.
- RF-CUA-04: El sistema debe permitir exportar una copia de seguridad con el nombre de la app, la versión, la fecha de exportación y los datos de cada problema registrado.
- RF-CUA-05: El sistema debe permitir importar una copia de seguridad con el nombre de la app, la versión, la fecha de exportación y los datos de cada problema registrado.
- RF-CUA-06: El sistema debe permitir exportar un problema registrado en formato Markdown.
- RF-CUA-07: El sistema debe permitir eliminar un problema registrado.
- RF-CUA-08: El sistema debe permitir editar la ficha de un problema registrado.
- RF-CUA-09: El sistema debe permitir marcar o desmarcar un repaso como hecho.
- RF-CUA-10: El sistema debe mostrar un índice de los problemas registrados agrupados por tema, y agrupar en "Sin tema" los que no tengan.
- RF-CUA-11: El sistema debe mostrar en Training la cantidad de repasos programados para hoy y atrasados.
- RF-CUA-12: El sistema debe validar que el nombre del problema no esté vacío al registrarlo o editarlo.
- RF-CUA-13: El sistema debe conservar la fecha de registro y los repasos marcados al editar un problema registrado.
- RF-CUA-14: El sistema debe guardar automáticamente como borrador lo que se escribe en el formulario y permitir recuperarlo o descartarlo.
- RF-CUA-15: El sistema debe validar el archivo de la copia de seguridad antes de importarlo y mostrar cuántos problemas son nuevos, iguales, con cambios o inválidos.
- RF-CUA-16: El sistema debe permitir combinar la copia de seguridad con el cuaderno: agregar los problemas nuevos, omitir los iguales, conservar la versión editada más recientemente de los que tienen cambios y mantener los repasos marcados en cualquiera de las dos versiones.
- RF-CUA-17: El sistema debe permitir reemplazar todo el cuaderno con la copia de seguridad, previa confirmación, y deshacer el reemplazo.
- RF-CUA-18: El sistema debe permitir deshacer la eliminación de un problema registrado.

#### Anuncios

- RF-ANU-01: El sistema debe mostrar al estudiante los anuncios activos (ya publicados y dentro de su fecha de vigencia) dirigidos a todos los miembros o a su nivel (beginner, junior o senior).
- RF-ANU-02: El sistema debe indicar al estudiante la cantidad de anuncios nuevos que aún no ha visto.
- RF-ANU-03: El sistema debe mostrar cada anuncio con su autor, fecha de publicación y mensaje, ordenados del más reciente al más antiguo, y marcar como nuevos los que el estudiante aún no ha visto.
- RF-ANU-04: El sistema debe registrar como vistos los anuncios cuando el estudiante los abra.

#### General

- RF-GEN-01: El sistema debe determinar el rango de Codeforces a partir del rating (Newbie < 1200, Pupil 1200-1399, Specialist 1400-1599, Expert 1600-1899, Candidate Master 1900-2099, Master 2100-2399, Grandmaster >= 2400) y mostrarlo con su color.
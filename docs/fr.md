# Requisitos funcionales

## Secciones del estudiante

### Pantallas

#### Entrar

- RF-ENT-01: El sistema debe permitir iniciar sesión con el correo o el handle de Codeforces y la contraseña.
- RF-ENT-02: El sistema debe permitir solicitar la recuperación de la contraseña con el correo de la cuenta.
- RF-ENT-03: El sistema debe notificar a los profesores sobre la solicitud de recuperación de contraseña de una cuenta aceptada.
- RF-ENT-04: El sistema debe verificar que la solicitud de recuperación de contraseña corresponda a un usuario existente.
- RF-ENT-05: El sistema debe permitir cerrar sesión.
- RF-ENT-06: El sistema debe restringir el acceso a la plataforma a usuarios con sesión iniciada; sin sesión solo debe mostrar las pantallas de inicio de sesión y registro.
- RF-ENT-07: El sistema debe impedir el inicio de sesión de una cuenta pendiente de aceptación e indicar que espera la aceptación de un profesor.
- RF-ENT-08: El sistema debe pedir al usuario que cambie la contraseña temporal (RF-MIE-07) al iniciar sesión con ella, validando que la nueva tenga al menos 8 caracteres y que se escriba dos veces igual.
- RF-ENT-09: El sistema debe impedir el inicio de sesión de una cuenta desactivada e indicar que debe contactar a un profesor para reactivarla.
- RF-ENT-10: El sistema debe rechazar una contraseña temporal caducada e indicar que se debe solicitar de nuevo la recuperación de la contraseña.
- RF-ENT-11: El sistema debe indicar, cuando se solicite la recuperación de la contraseña de una cuenta pendiente de aceptación o desactivada, que espera la aceptación de un profesor o que debe contactar a un profesor para reactivarla, sin notificar a los profesores.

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
- RF-REG-11: El sistema debe obtener de Codeforces el rating, el rango, los problemas resueltos y el historial de contests del usuario, y calcular con ellos su avance en los temas de Guía.
- RF-REG-12: El sistema debe dejar la cuenta pendiente de aceptación por un profesor (RF-MIE-02) una vez validada la cuenta de Codeforces.
- RF-REG-13: El sistema debe validar que el correo tenga un formato válido (usuario@dominio.extensión).
- RF-REG-14: El sistema debe permitir solicitar otro problema de verificación, con un nuevo token, cuando venza el tiempo del token anterior.
- RF-REG-15: El sistema debe permitir cambiar el handle de Codeforces ingresado antes de validar la cuenta.
- RF-REG-16: El sistema debe informar al estudiante, al terminar el registro, que su cuenta está pendiente de aceptación por un profesor.

#### Guía y Práctica

- RF-GUI-01: El sistema debe dividir los temas en los 3 niveles del grupo (beginner, junior y senior).
- RF-GUI-02: El sistema debe dividir cada tema en subtemas.
- RF-GUI-03: El sistema debe registrar los problemas esenciales que el usuario marque manualmente como completados y calcular la proporción de esenciales que ha completado.
- RF-GUI-04: El sistema debe verificar en Codeforces el estado de los problemas de cada subtema.
- RF-GUI-05: El sistema debe registrar los problemas extra que el usuario marque manualmente como completados.
- RF-GUI-06: El sistema debe mostrar los recursos de cada subtema con su tipo (artículo, blog, video o libro), título, fuente y enlace.
- RF-GUI-07: El sistema debe mostrar el avance de cada tema como problemas resueltos sobre el total, junto con su cantidad de subtemas.
- RF-GUI-08: El sistema debe mostrar la descripción de cada subtema.
- RF-GUI-09: El sistema debe mostrar en cada problema esencial y extra su nombre, plataforma, rating (si tiene) y enlace.
- RF-GUI-10: El sistema debe mostrar los problemas de Codeforces de cada subtema con su nombre, enlace y estado (AC, WA o pendiente) según la verificación en Codeforces (RF-GUI-04).
- RF-GUI-11: El sistema debe mostrar al estudiante solo la versión publicada del contenido de Guía (RF-CON-12), sin los cambios en borrador.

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
- RF-SIM-14: El sistema debe mostrar un marcador que indique, por problema, si fue resuelto, la cantidad de intentos fallidos y el tiempo del AC, contado desde el inicio del contest hasta la hora del envío en Codeforces.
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
- RF-DUE-11: El sistema debe permitir al jugador verificar en Codeforces si obtuvo AC en el problema de la ronda, con una espera de 30 segundos entre verificaciones.
- RF-DUE-12: El sistema debe otorgar el punto de la ronda al jugador que envió primero un AC, según la hora del envío en Codeforces, y no otorgarlo a nadie si se acaba el tiempo sin AC.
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
- RF-DUE-22: El sistema debe pausar el temporizador de la ronda mientras Codeforces no responda (RNF-ICF-15), indicarlo a ambos jugadores con el tiempo restante detenido y el próximo intento de conexión, y reanudarlo con una cuenta regresiva de 3 segundos cuando Codeforces vuelva a responder.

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

- RF-RAN-01: El sistema debe ordenar a los miembros según la cantidad de problemas resueltos y de días activos (días en los que resolvieron al menos un problema en Codeforces, incluido el problema del día, o usaron la plataforma con su sesión) durante el ciclo actual (RF-CIC-01).
- RF-RAN-02: El sistema debe comparar la posición de cada miembro con la de la semana anterior, indicando cuántos puestos subió o bajó, y, en la primera semana de un ciclo, indicar que aún no hay una semana anterior con la cual comparar.
- RF-RAN-03: El sistema debe generar un ranking general y uno por nivel.
- RF-RAN-04: El sistema debe mostrar el ciclo actual con su tipo y los días que faltan para que termine o, si no tiene fecha de fin o ya pasó sin un ciclo siguiente, indicar que sigue vigente hasta que empiece el próximo.
- RF-RAN-05: El sistema debe contar en el ranking de un nivel solo los problemas resueltos y los días activos del miembro desde la fecha en que se le asignó ese nivel.
- RF-RAN-06: El sistema debe contar en el ranking general solo los problemas resueltos y los días activos del miembro desde su fecha de ingreso, cuando esta sea posterior al inicio del ciclo.
- RF-RAN-07: El sistema debe contar en el ranking a un miembro reactivado a mitad del ciclo solo con los problemas resueltos y los días activos desde su reactivación.
- RF-RAN-08: El sistema debe mostrar bajo el nombre de un miembro una nota cuando subió de nivel al empezar el ciclo (en el ranking de su nivel), cuando ingresó a mitad del ciclo o cuando fue reactivado, indicando desde qué fecha cuenta.

#### Logros

- RF-LOG-01: El sistema debe otorgar al estudiante los logros que el profesor le entregue a mano (RF-GLO-09) y quitárselos cuando el profesor los retire (RF-GLO-12).
- RF-LOG-02: El sistema debe verificar con Codeforces los logros que dependen de la actividad del usuario en Codeforces.
- RF-LOG-03: El sistema debe clasificar los logros en obtenidos y pendientes.
- RF-LOG-04: El sistema debe otorgar automáticamente los logros que dependen de la actividad en la plataforma (duelos, simulaciones, problema del día, niveles de Guía y ranking).
- RF-LOG-05: El sistema debe mostrar la cantidad de logros obtenidos sobre el total de logros activos.

#### Perfil

- RF-PER-01: El sistema debe permitir a los miembros ver el perfil de cualquier miembro a partir de su handle.
- RF-PER-02: El sistema debe mostrar un mensaje de miembro no encontrado cuando el handle no exista o la cuenta del miembro esté desactivada (RF-MIE-09).
- RF-PER-03: El sistema debe organizar el perfil en dos pestañas: "En el club" y "En Codeforces".

##### Cabecera

- RF-PER-04: El sistema debe mostrar la foto de perfil (o la inicial del handle si no tiene foto), el handle, el rango y el rating actual de Codeforces (RF-GEN-01) y el nivel del miembro en el GPC.
- RF-PER-05: El sistema debe mostrar el puesto del miembro en el ranking de su nivel y en el ranking general del ciclo actual, según RF-RAN-01 y RF-RAN-03.
- RF-PER-06: El sistema debe mostrar la fecha de ingreso del miembro al grupo de estudio, registrada por el profesor (RF-MIE-03).
- RF-PER-07: El sistema debe permitir, desde el perfil de otro miembro, compararse con él y retarlo a duelo.
- RF-PER-08: El sistema debe indicar, en el perfil propio, que es la vista que tienen los demás miembros, sin mostrar las opciones de comparar ni retar a duelo.

##### En el club

- RF-PER-09: El sistema debe calcular, para el ciclo actual, los problemas resueltos, los días activos (RF-RAN-01), la racha actual de días con al menos un problema resuelto, la mejor racha y la mejor performance en simulaciones con su formato y fecha.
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
- RF-PER-34: El sistema debe comparar, para el ciclo actual o el mes actual, los problemas resueltos, los días activos, la racha actual, la mejor racha (RF-PER-09), la mejor performance y la cantidad de simulaciones de ambos miembros.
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
- RF-ANU-05: El sistema debe mostrar al estudiante, junto con los anuncios, un aviso por cada logro que el profesor le entregue a mano, con el nombre del logro, el profesor que lo entregó y su mensaje si lo escribió.
- RF-ANU-06: El sistema debe contar el aviso de un logro como nuevo (RF-ANU-02) hasta que el estudiante lo abra, y quitarlo después de abrirlo o cuando el profesor le quite el logro.
- RF-ANU-07: El sistema debe mostrar al estudiante, cuando lo promuevan al empezar un ciclo o un profesor le cambie el nivel, un aviso junto con los anuncios con su nuevo nivel, que cuenta como nuevo hasta que lo abra y luego se quita; si hay varios cambios de nivel sin abrir, solo muestra el último.
- RF-ANU-08: El sistema debe mostrar primero los avisos personales, uno por uno, y después los anuncios.

#### General

- RF-GEN-01: El sistema debe determinar el rango de Codeforces a partir del rating (Newbie < 1200, Pupil 1200-1399, Specialist 1400-1599, Expert 1600-1899, Candidate Master 1900-2099, Master 2100-2399, Grandmaster >= 2400) y mostrarlo con su color.
- RF-GEN-02: El sistema debe calcular todas las fechas y horas (medianoche del problema del día, días activos, rachas, semanas, ciclos y anuncios) en hora de Perú (UTC−5), incluidas las de los envíos obtenidos de Codeforces.

## Secciones del profesor

### Pantallas

#### Panel

- RF-PAN-01: El sistema debe llevar al profesor al Panel al iniciar sesión.
- RF-PAN-02: El sistema debe mostrar el Panel solo a los profesores y llevar a Training a cualquier otro usuario que intente entrar.
- RF-PAN-03: El sistema debe tratar a cada profesor como un miembro más, con todas las funciones del estudiante, y darle además acceso al Panel.
- RF-PAN-04: El sistema debe incluir a los profesores en el ranking, en la Actividad del grupo y en las estadísticas como a cualquier otro miembro.
- RF-PAN-05: El sistema debe mostrar en la barra de navegación el handle del profesor con el rol "Profesor", en lugar de su rating.
- RF-PAN-06: El sistema debe mostrar en el Panel los accesos a Miembros, Ciclos, Problema del día, Hacer un anuncio, Actividad del grupo, Contenido y Logros.
- RF-PAN-07: El sistema debe permitir varios profesores; el rol de profesor se asigna o se quita a la cuenta de un miembro directamente en la base de datos.
- RF-PAN-08: El sistema debe permitir al profesor abrir su propio perfil desde la barra de navegación.
- RF-PAN-09: El sistema debe mostrar en el acceso a Miembros la cantidad de cuentas pendientes de aceptación y de solicitudes de recuperación de contraseña, , en el acceso a Ciclos la cantidad de solicitudes de eliminación de ciclos pendientes de otros profesores y en el acceso a Problema del día la cantidad de niveles sin problema elegido para el día siguiente.
- RF-PAN-10: El sistema debe gestionar a los profesores en Miembros y en las opciones de cada ciclo como a cualquier otro miembro, incluida la recuperación de su contraseña.

#### Miembros

- RF-MIE-01: El sistema debe mostrar al profesor las cuentas pendientes de aceptación con el nombre, apellido, correo, handle, rating y rango de Codeforces y la fecha de registro.
- RF-MIE-02: El sistema debe permitir al profesor aceptar una cuenta pendiente asignándole un nivel (beginner, junior o senior).
- RF-MIE-03: El sistema debe permitir al profesor, al aceptar una cuenta, elegir como fecha de ingreso la fecha de aceptación o ingresar otra fecha.
- RF-MIE-04: El sistema debe permitir al profesor rechazar una cuenta pendiente, eliminándola y dejando libres su correo y su handle para un nuevo registro.
- RF-MIE-05: El sistema debe permitir al profesor cambiar el nivel, con aviso al miembro (RF-ANU-07), y corregir la fecha de ingreso de un miembro.
- RF-MIE-06: El sistema debe mostrar al profesor las solicitudes de recuperación de contraseña pendientes con el nombre, correo y handle del miembro y la fecha de la solicitud.
- RF-MIE-07: El sistema debe permitir al profesor generar una contraseña temporal para el miembro que solicitó la recuperación, que caduca a las 24 horas si no se usa.
- RF-MIE-08: El sistema debe mostrar al profesor la lista de miembros aceptados con su nombre, handle, nivel, fecha de ingreso, estado (activo o desactivado) y si es profesor, y permitir buscarlos por handle o nombre.
- RF-MIE-09: El sistema debe permitir al profesor desactivar la cuenta de un miembro: no podrá iniciar sesión, saldrá del ranking, de la Actividad del grupo de los períodos posteriores a su desactivación, de la entrega de logros y de los destinatarios de los anuncios, y su perfil no se mostrará, pero se conservarán sus datos.
- RF-MIE-10: El sistema debe permitir al profesor reactivar la cuenta desactivada de un miembro.
- RF-MIE-11: El sistema debe permitir al profesor eliminar definitivamente una cuenta desactivada, previa confirmación, borrando sus datos y dejando libres su correo y su handle; los duelos que jugó se conservan en el historial de sus rivales con su handle, sin enlace a su perfil.
- RF-MIE-12: El sistema debe sugerir, al aceptar una cuenta, un nivel según su rating de Codeforces (senior desde 1600, junior desde 1300 y beginner por debajo), que el profesor puede cambiar.
- RF-MIE-13: El sistema debe mostrar la contraseña temporal una sola vez al profesor que la genera, con la hora en que caduca, y permitir copiarla.

#### Ciclos

- RF-CIC-01: El sistema debe permitir al profesor crear un ciclo de tipo verano, primer ciclo o segundo ciclo, con fecha de inicio y, opcionalmente, fecha de fin.
- RF-CIC-02: El sistema debe hacer que los ciclos sean contiguos: si el ciclo actual tiene una fecha de fin que aún no llega, el nuevo empieza el día siguiente; si no la tiene o ya pasó, la fecha de inicio del nuevo cierra el ciclo actual el día anterior.
- RF-CIC-03: El sistema debe mantener vigente un ciclo sin fecha de fin, o que llegó a su fecha de fin sin que se haya creado el siguiente, hasta que empiece el siguiente.
- RF-CIC-04: El sistema debe mostrar la lista de ciclos con su tipo, fecha de inicio, fecha de fin (si tiene) y estado (actual, pasado o próximo).
- RF-CIC-05: El sistema debe pedir al profesor, al crear un ciclo, que elija para cada miembro activo una opción: mantener su nivel (por defecto), promoverlo al nivel siguiente (de beginner a junior o de junior a senior) o desactivar su cuenta (RF-MIE-09).
- RF-CIC-06: El sistema debe cerrar el ciclo anterior, aplicar las promociones y desactivaciones elegidas y reiniciar el ranking al empezar un ciclo.
- RF-CIC-07: El sistema debe permitir a un profesor solicitar la eliminación de un ciclo que ya empezó y eliminarlo solo cuando otro profesor distinto apruebe la solicitud.
- RF-CIC-08: El sistema debe sumar al ciclo anterior el progreso de un ciclo eliminado, extendiendo el ciclo anterior hasta el inicio del ciclo próximo o, si no hay uno, dejándolo como ciclo actual sin fecha de fin.
- RF-CIC-09: El sistema debe mostrar a los profesores las solicitudes de eliminación de ciclos pendientes, con el ciclo y el profesor que la solicitó, y permitir que otro profesor la apruebe.
- RF-CIC-10: El sistema debe permitir al profesor que solicitó la eliminación de un ciclo cancelarla mientras esté pendiente.
- RF-CIC-11: El sistema debe revertir, al eliminar un ciclo que ya empezó, las promociones y desactivaciones aplicadas al iniciarlo, devolviendo a cada miembro el nivel y el estado que tenía antes, y quitar los avisos de nuevo nivel (RF-ANU-07) de esas promociones.
- RF-CIC-12: El sistema debe permitir editar las fechas y las opciones de cada miembro de un ciclo próximo, o cancelarlo, hasta que empiece.
- RF-CIC-13: El sistema debe permitir un solo ciclo próximo a la vez.
- RF-CIC-14: El sistema debe enviar un aviso a cada miembro promovido al empezar el ciclo (RF-ANU-07).
- RF-CIC-15: El sistema debe impedir la eliminación del primer ciclo, porque no tiene un ciclo anterior al cual sumar su progreso.
- RF-CIC-16: El sistema debe asignar la opción de mantener el nivel a los miembros aceptados después de crear el ciclo próximo, y permitir cambiarla mientras el ciclo no empiece (RF-CIC-12).
- RF-CIC-17: El sistema debe proponer, al crear un ciclo, el tipo que sigue al actual (verano, primer ciclo y segundo ciclo, en ese orden) y como inicio el día siguiente al fin del ciclo actual o, si no tiene fin, el día siguiente a hoy.
- RF-CIC-18: El sistema debe permitir promover de una vez a todos los miembros de un nivel al crear o editar un ciclo.
- RF-CIC-19: El sistema debe validar que el ciclo empiece a partir del día siguiente y que su fecha de fin, si tiene, sea posterior al inicio.
- RF-CIC-20: El sistema debe mostrar del ciclo actual la cantidad de miembros activos y de los promovidos y desactivados al empezar, y del ciclo próximo la cantidad de miembros que mantienen su nivel, se promueven o se desactivan.

#### Actividad del grupo

- RF-ACT-01: El sistema debe permitir filtrar la actividad del grupo por nivel (general, beginner, junior o senior).
- RF-ACT-02: El sistema debe permitir elegir el período: semana (de lunes a domingo), mes, ciclo (actual o anteriores, según RF-CIC-01) o general (desde que empezó el grupo).
- RF-ACT-03: El sistema debe permitir navegar a los períodos anteriores y volver hasta el actual, excepto en el período general.
- RF-ACT-04: El sistema debe calcular para el período la cantidad de miembros que resolvieron al menos un problema sobre el total, la cantidad de problemas resueltos y su diferencia con el período anterior, la cantidad de miembros que participaron en al menos un contest de Codeforces y la cantidad de logros desbloqueados entre todos los miembros.
- RF-ACT-05: El sistema debe destacar a los miembros con más problemas resueltos, mayor subida de rating y racha más larga de días con al menos un problema resuelto en el período, y al que llegó a un nuevo rango o, si ninguno lo hizo, al de mejor rating, con enlace a su perfil si su cuenta sigue activa.
- RF-ACT-06: El sistema debe listar a los miembros que participaron en contests de Codeforces en el período con la cantidad de contests y el cambio de rating, ordenados por cantidad de contests y luego por cambio de rating, mostrando los 7 primeros y la cantidad restante.
- RF-ACT-07: El sistema debe calcular el avance del grupo en cada tema como el promedio del avance (RF-GUI-07) de los miembros del nivel del tema, y mostrar en la vista general los 3 primeros temas de cada nivel.
- RF-ACT-08: El sistema debe mostrar una tabla de miembros con su handle, nivel, rating, problemas resueltos y contests en el período, tema del último problema de Guía trabajado y fecha de su último día activo (RF-RAN-01), ordenada por problemas resueltos y luego por rating, con enlace a su perfil si su cuenta sigue activa.
- RF-ACT-09: El sistema debe permitir buscar miembros por handle en la tabla de miembros.
- RF-ACT-10: El sistema debe permitir exportar la tabla de miembros, con la búsqueda aplicada, en formato CSV con el handle, nivel, rating, problemas resueltos, contests, cambio de rating, tema actual, última actividad y período.
- RF-ACT-11: El sistema debe mostrar la actividad de un período pasado, incluidos los ciclos anteriores, con los miembros que estaban activos y el nivel que tenían en ese período, aunque hoy estén desactivados.

#### Contenido

- RF-CON-01: El sistema debe permitir elegir un nivel y mostrar sus temas con la cantidad de subtemas, desplegando los subtemas de cada tema.
- RF-CON-02: El sistema debe permitir agregar un tema a un nivel con su nombre e ícono.
- RF-CON-03: El sistema debe permitir agregar un subtema a un tema.
- RF-CON-04: El sistema debe permitir eliminar un subtema; al publicarse la eliminación, se borran las marcas de los estudiantes en sus problemas y se recalcula el avance del tema y de los roadmaps.
- RF-CON-05: El sistema debe permitir editar el nombre y la descripción de un subtema.
- RF-CON-06: El sistema debe permitir agregar, editar y quitar recursos de un subtema con su tipo (artículo, blog, video o libro), título, fuente y enlace.
- RF-CON-07: El sistema debe permitir agregar, editar y quitar problemas esenciales, problemas de Codeforces y problemas extra de un subtema con su plataforma (Codeforces, CSES, AtCoder, vjudge o SPOJ), nombre, enlace y rating opcional.
- RF-CON-08: El sistema debe permitir reordenar los recursos y problemas dentro de cada sección, arrastrándolos o con el teclado.
- RF-CON-09: El sistema debe completar, a partir del enlace ingresado, el tipo y la fuente del recurso o la plataforma y el nombre del problema, y obtener de Codeforces el nombre y el rating de sus problemas.
- RF-CON-10: El sistema debe validar que el enlace empiece con http:// o https://, que el recurso tenga título, que el problema tenga nombre y que el rating esté entre 0 y 4000.
- RF-CON-11: El sistema debe guardar automáticamente como borrador los cambios en temas y subtemas (agregar, editar, eliminar o reordenar), sin mostrarlos a los miembros, e indicar qué temas y subtemas tienen cambios en borrador.
- RF-CON-12: El sistema debe permitir publicar los cambios en borrador para que los vean los miembros, validando que cada tema y subtema tenga nombre.
- RF-CON-13: El sistema debe permitir descartar los cambios en borrador y volver a la versión publicada.
- RF-CON-14: El sistema debe permitir ver un subtema publicado tal como lo ve el estudiante.
- RF-CON-15: El sistema debe permitir editar el nombre y el ícono de un tema.
- RF-CON-16: El sistema debe permitir eliminar un tema con sus subtemas, con las mismas consecuencias que eliminar un subtema (RF-CON-04).
- RF-CON-17: El sistema debe permitir reordenar los temas de un nivel y los subtemas de un tema; ese orden es el que siguen Guía y Roadmap (RF-ROA-04).
- RF-CON-18: El sistema debe permitir al profesor elegir, para cada nivel, los temas que se planea avanzar en el ciclo actual y marcar como avanzados, con su fecha, los que el grupo termine de ver; ambas listas empiezan vacías en cada ciclo nuevo, y quitar un tema del plan quita su marca de avanzado.
- RF-CON-19: El sistema debe compartir el contenido entre todos los profesores, de modo que cualquiera pueda editar y publicar los borradores.

#### Problema del día

- RF-PDD-01: El sistema debe permitir al profesor configurar el rango de rating de cada nivel para el problema del día.
- RF-PDD-02: El sistema debe permitir al profesor buscar candidatos para el problema del día de un nivel eligiendo uno o más temas y un rango de rating, que por defecto es el configurado para el nivel.
- RF-PDD-03: El sistema debe mostrar como candidatos problemas de Codeforces de los temas y el rango de rating elegidos que ningún miembro del nivel haya resuelto.
- RF-PDD-04: El sistema debe usar, cuando el profesor no elija ningún tema, los temas avanzados por el nivel en el ciclo actual (RF-CON-18) o, si aún no hay ninguno, el primer tema del catálogo del nivel.
- RF-PDD-05: El sistema debe permitir al profesor elegir entre los candidatos el problema del día siguiente de cada nivel.
- RF-PDD-06: El sistema debe publicar automáticamente un candidato de los temas por defecto del nivel (RF-PDD-04), dentro de su rango de rating, cuando el profesor no haya elegido el problema del día de ese nivel antes de la medianoche.
- RF-PDD-07: El sistema debe permitir al profesor quitar el problema elegido para el día siguiente antes de la medianoche.
- RF-PDD-08: El sistema debe mostrar, para cada nivel, el problema del día actual con la cantidad de miembros del nivel que lo resolvieron, y el elegido para el día siguiente o, si falta, de qué temas y en qué rango se publicará uno automáticamente (RF-PDD-06).
- RF-PDD-09: El sistema debe indicar en la búsqueda de candidatos la cantidad de problemas que no se muestran porque algún miembro del nivel ya los resolvió.

#### Logros

- RF-GLO-01: El sistema debe mostrar al profesor todos los logros con su ilustración, nombre, descripción, forma de obtención, si está activo, si falta programarlo y la cantidad de miembros que lo tienen sobre el total.
- RF-GLO-02: El sistema debe permitir filtrar los logros por forma de obtención (todos, Codeforces, la página o el profesor), indicando la cantidad de cada una.
- RF-GLO-03: El sistema debe permitir crear un logro.
- RF-GLO-04: El sistema debe permitir editar la ilustración (elegida de un catálogo), el nombre, la descripción y la forma de obtención de un logro: automático con Codeforces, automático con la página o entregado por el profesor.
- RF-GLO-05: El sistema debe validar que el nombre del logro no esté vacío.
- RF-GLO-06: El sistema debe registrar, para los logros automáticos, la condición para programarlos y su estado en el código (falta programar o programado).
- RF-GLO-07: El sistema debe permitir desactivar y activar un logro; un logro desactivado no se muestra ni cuenta en la página Logros de ningún miembro, y quienes lo tenían lo recuperan si se reactiva.
- RF-GLO-08: El sistema debe mostrar los logros activos que entrega el profesor con la cantidad de miembros que los tienen, y permitir crear uno nuevo desde ahí.
- RF-GLO-09: El sistema debe permitir entregar un logro a uno o varios miembros, buscándolos por handle, e indicar los que ya lo tienen con la fecha de entrega.
- RF-GLO-10: El sistema debe permitir escribir un mensaje opcional para quienes reciben el logro.
- RF-GLO-11: El sistema debe registrar la fecha de cada entrega y el profesor que la hizo, y mostrar las últimas 8 entregas con el miembro, el logro, el profesor y la fecha.
- RF-GLO-12: El sistema debe permitir al profesor quitar a un miembro un logro que él mismo le entregó a mano.
- RF-GLO-13: El sistema debe enviar un aviso al miembro cuando reciba un logro entregado a mano (RF-ANU-05).

#### Anuncios

- RF-GAN-01: El sistema debe permitir publicar un anuncio para todos los miembros o para uno o más niveles, e indicar a cuántos miembros llegará.
- RF-GAN-02: El sistema debe validar que el anuncio tenga un mensaje de 280 caracteres como máximo y al menos un destinatario, mostrando la cantidad de caracteres escritos.
- RF-GAN-03: El sistema debe permitir publicar el anuncio ahora, al día siguiente a las 8:00 o en una fecha y hora elegidas.
- RF-GAN-04: El sistema debe permitir mostrar el anuncio durante una semana desde su publicación, hasta una fecha elegida o hasta que se quite, validando que el último día no sea anterior a la publicación.
- RF-GAN-05: El sistema debe mostrar una vista previa del anuncio como lo verá un miembro de cada nivel en Training, junto con los demás anuncios activos de ese nivel.
- RF-GAN-06: El sistema debe clasificar los anuncios en activos, programados y pasados, indicando la cantidad de cada grupo.
- RF-GAN-07: El sistema debe permitir al profesor editar los anuncios que él publicó.
- RF-GAN-08: El sistema debe permitir al profesor quitar los anuncios que él publicó.
- RF-GAN-09: El sistema debe mostrar al profesor en Training todos los anuncios activos, sin filtrar por nivel.
- RF-GAN-10: El sistema debe mostrar a cada profesor los anuncios de todos los profesores, indicando el autor de cada uno.
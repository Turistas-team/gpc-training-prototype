# Requisitos no funcionales

## Arquitectura y despliegue

- RNF-ARQ-01: El sistema debe organizarse en una aplicación modular, con los módulos Core y Práctica (Duelo y Simulación), y en un proceso aparte para CF Sync.
- RNF-ARQ-02: El sistema debe permitir reiniciar o actualizar la aplicación y CF Sync por separado, y reiniciar automáticamente cualquiera de los dos si se detiene por un error.
- RNF-ARQ-03: El sistema debe desplegarse en un solo servidor con Docker Compose, con contenedores para el proxy, la aplicación, CF Sync y PostgreSQL; el proxy también debe servir las páginas estáticas.
- RNF-ARQ-04: El sistema debe usar una sola base de PostgreSQL con un esquema por módulo (core, practica y cf) y un usuario de base de datos por módulo que solo puede escribir en su esquema.
- RNF-ARQ-05: El sistema debe permitir que un módulo lea los datos de otro solo mediante vistas del esquema del otro, que sirven como contrato estable.
- RNF-ARQ-06: El sistema debe comunicar CF Sync y la aplicación mediante eventos guardados en una tabla de trabajos de PostgreSQL, de modo que procesar dos veces el mismo evento no cambie el resultado; dentro de la aplicación, los módulos deben comunicarse con llamadas internas.
- RNF-ARQ-07: El sistema debe guardar las sesiones en el servidor, identificadas por un token opaco, y borrarlas al cerrar sesión, al desactivar la cuenta o al cambiar la contraseña.
- RNF-ARQ-08: El sistema debe calcular a partir de la fecha, en el momento de consultarlos, el ciclo vigente, la caducidad de las contraseñas temporales, la visibilidad de los anuncios y si el problema del día se resolvió antes de la medianoche según la hora del envío en Codeforces (RF-DIA-03), sin depender de tareas programadas.
- RNF-ARQ-09: El sistema debe limitar las tareas programadas al bucle de sincronización de CF Sync (RNF-ICF-06 a RNF-ICF-10), a una tarea diaria de la aplicación a las 00:00 hora de Perú que empieza los ciclos (RF-CIC-06) y publica el problema del día que falte (RF-PDD-06), y al respaldo diario (RNF-DAT-02).
- RNF-ARQ-10: El sistema debe ejecutar la tarea de las 00:00 de modo que repetirla no aplique dos veces sus cambios, y ejecutarla al arrancar si no se ejecutó a su hora.
- RNF-ARQ-11: El sistema debe registrar los días activos de cada miembro en hora de Perú (RF-RAN-01): el día en que usa la plataforma con su sesión, en su primera petición del día, y el día de cada problema resuelto que registra CF Sync; y debe actualizar su última actividad en la plataforma como máximo una vez por minuto.
- RNF-ARQ-12: El sistema debe enviar las actualizaciones en vivo del perfil, de la comparación y de los avisos generales (como que Codeforces no responde) mediante SSE, y las de Duelo mediante WebSocket.
- RNF-ARQ-13: El sistema debe publicar en el esquema de CF Sync el estado de la conexión con Codeforces, para que la aplicación lo indique en las vistas y pause los duelos (RF-DUE-22).

## Integración con Codeforces

- RNF-ICF-01: El sistema debe conectarse a la API de Codeforces solo a través de CF Sync.
- RNF-ICF-02: El sistema debe hacer como máximo una llamada a la API de Codeforces cada 2 segundos, sumando las de todos los módulos.
- RNF-ICF-03: El sistema debe atender las llamadas a Codeforces en este orden de prioridad: verificaciones de Duelo, verificación de la cuenta en el registro (RF-REG-09 y RF-REG-10), verificaciones de Simulación, actualizaciones pedidas al abrir un perfil o una comparación y sincronización de rutina.
- RNF-ICF-04: El sistema debe guardar en la copia de CF Sync toda respuesta de Codeforces, sin importar qué módulo la pidió, de modo que guardar de nuevo un envío existente no cambie nada.
- RNF-ICF-05: El sistema debe pedir de cada miembro solo los envíos posteriores al último que ya tiene guardado.
- RNF-ICF-06: El sistema debe mantener los envíos de Codeforces de cada miembro con una antigüedad máxima de 1 minuto si está usando la plataforma, 3 minutos si hizo un envío en la última hora, 10 minutos si estuvo activo durante el día y 15 minutos en los demás casos.
- RNF-ICF-07: El sistema debe determinar la actividad de cada miembro (RNF-ICF-06) con su última actividad en la plataforma (RNF-ARQ-11) y los envíos ya guardados, sin usar la última conexión que informa Codeforces.
- RNF-ICF-08: El sistema debe consultar cada 5 minutos el rating y el rango de todos los miembros en una sola llamada y, si el rating de un miembro cambió, obtener su historial de contests.
- RNF-ICF-09: El sistema debe revisar cada hora el calendario de contests de Codeforces y consultar el rating de los miembros cada minuto, empezando 10 minutos después de que termina un contest y hasta que se publiquen sus cambios de rating, con las esperas crecientes de RNF-ICF-15 si Codeforces falla.
- RNF-ICF-10: El sistema debe actualizar una vez al día la lista de problemas de Codeforces con su rating y sus temas, y revisar completos los envíos de cada miembro para recuperar los que se hayan perdido.
- RNF-ICF-11: El sistema debe mostrar al instante los datos guardados al abrir un perfil o una comparación, pedir en segundo plano la actualización de los miembros involucrados y actualizar la página al llegar los datos, sin volver a pedirla si el miembro se sincronizó hace menos de 1 minuto.
- RNF-ICF-12: El sistema debe actualizar los envíos de los jugadores antes de elegir los problemas de un duelo o de una simulación.
- RNF-ICF-13: El sistema debe verificar también al rival cuando un jugador de un duelo verifica su AC y antes de cerrar una ronda por tiempo, para otorgar el punto según la hora del envío (RF-DUE-12).
- RNF-ICF-14: El sistema debe indicar, en las vistas con información de Codeforces, cuándo se actualizó por última vez.
- RNF-ICF-15: El sistema debe reintentar las llamadas fallidas a Codeforces con esperas cada vez mayores, pausar la sincronización durante un tiempo después de varios errores seguidos e indicar en la plataforma que Codeforces no responde.

## Rendimiento

- RNF-REN-01: El sistema debe soportar 50 miembros, con 5 usando la plataforma al mismo tiempo.
- RNF-REN-02: El sistema debe mostrar cada pantalla en menos de 2 segundos con 5 miembros usando la plataforma al mismo tiempo.
- RNF-REN-03: El sistema debe enviar en vivo a ambos jugadores de un duelo los cambios de la sala y de la partida, sin que tengan que recargar la página.

## Disponibilidad

- RNF-DIS-01: El sistema debe mantener disponibles Entrar, Crea tu cuenta, Guía, Roadmap, el problema del día, el Cuaderno y el Panel aunque CF Sync no responda o el módulo Práctica falle.
- RNF-DIS-02: El sistema debe seguir mostrando la información de Codeforces guardada cuando CF Sync o Codeforces no respondan.
- RNF-DIS-03: El sistema debe mostrar Duelo y Simulación como no disponibles cuando el módulo Práctica falle, sin afectar al resto de la plataforma.
- RNF-DIS-04: El sistema debe conservar el estado de los duelos y simulaciones en curso para continuarlos si la aplicación se reinicia, y permitir a los jugadores reconectarse.

## Monitoreo

- RNF-MON-01: El sistema debe registrar la antigüedad de los datos de Codeforces de cada miembro y el uso del límite de llamadas a Codeforces.
- RNF-MON-02: El sistema debe ofrecer un endpoint de salud que indique error cuando la aplicación o CF Sync no respondan o los datos de Codeforces superen la antigüedad máxima (RNF-ICF-06).
- RNF-MON-03: El sistema debe ser vigilado por un monitor externo que avise al equipo de desarrollo cuando el endpoint de salud indique error.
- RNF-MON-04: El sistema debe registrar los errores de la aplicación y de CF Sync con su fecha y su contexto.

## Seguridad

- RNF-SEG-01: El sistema debe cifrar con HTTPS todo el tráfico entre el navegador y el servidor.
- RNF-SEG-02: El sistema debe guardar las contraseñas, incluidas las temporales, solo como hash con un algoritmo diseñado para contraseñas (por ejemplo, Argon2 o bcrypt).
- RNF-SEG-03: El sistema debe mantener la sesión iniciada durante 30 días o hasta que el usuario la cierre.
- RNF-SEG-04: El sistema debe verificar en el servidor el rol y los permisos de cada petición, como el acceso al Panel o la edición de los anuncios propios, sin confiar en lo que oculta la interfaz.
- RNF-SEG-05: El sistema debe impedir el inicio de sesión de una cuenta durante 15 minutos después de 5 intentos fallidos seguidos.

## Datos y respaldos

- RNF-DAT-01: El sistema debe guardar el Cuaderno de cada miembro en el servidor, generar desde la base la copia de seguridad exportada (RF-CUA-04) y validar en el servidor la copia importada (RF-CUA-15).
- RNF-DAT-02: El sistema debe hacer cada día una copia de seguridad de la base de datos, guardarla fuera del servidor y conservar las últimas 30.
- RNF-DAT-03: El sistema debe poder restaurarse en otro servidor a partir de la última copia de seguridad.
- RNF-DAT-04: El sistema debe poder reconstruir la copia de CF Sync consultando de nuevo la API de Codeforces si se pierde.
- RNF-DAT-05: El sistema debe guardar las fechas y horas en UTC y convertirlas a hora de Perú (RF-GEN-02) al calcularlas y mostrarlas.
- RNF-DAT-06: El sistema debe mostrar las fotos de perfil desde la dirección que entrega Codeforces, sin guardar una copia.

## Compatibilidad y usabilidad

- RNF-COM-01: El sistema debe funcionar en las versiones actuales de Chrome, Firefox, Edge y Safari.
- RNF-COM-02: El sistema debe adaptarse a pantallas de computadora y de celular.
- RNF-COM-03: El sistema debe reducir las animaciones cuando el usuario lo tenga configurado en su dispositivo.

## Operación

- RNF-OPE-01: El sistema debe aplicar los cambios de la base de datos mediante migraciones versionadas, en un solo conjunto ordenado por módulo.
- RNF-OPE-02: El sistema debe contar con un entorno de desarrollo y uno de producción separados.
- RNF-OPE-03: El sistema debe guardar las credenciales de la base de datos y demás secretos fuera del repositorio, como variables de entorno del servidor.
- RNF-OPE-04: El sistema debe verificar automáticamente cada cambio del repositorio (compilación, pruebas y migraciones) antes de desplegarlo.

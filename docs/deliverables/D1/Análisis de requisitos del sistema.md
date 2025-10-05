# Documento de análisis de requisitos del sistema
**Asignatura:** Diseño y Pruebas (Grado en Ingeniería del Software, Universidad de Sevilla)  
**Curso académico:** 2025/2026
**Grupo/Equipo:** L8-4  
**Nombre del proyecto:** Upstream 
**Repositorio:** https://github.com/gii-is-DP1/dp1-2025-2026-l8-4  
**Integrantes (máx. 6):** 
- Mario Domínguez López.
- George Emanuel Cristodorescu Dumitru.
- Emilio Metro Álvarez.
- Carlos Ruiz-Mateos Valdivieso.
- Daniel Salado Hidalgo.
- Carlos Vázquez Palomero.

## Introducción

### Descripción general del proyecto:
En este proyecto se implementará en una aplicación web el juego de mesa Upstream. Para ello, nuestra página deberá ser capaz de solucionar los problemas principales a los que se podría enfrentar un usuario que esté interesado en probarlo, como la búsqueda de partidas y jugadores, el asegurar que se pueda disfrutar de una partida al completo en la plataforma, y permitir el disfrute de Upstream sin necesidad de una copia física ni de reunirse de forma presencial con el resto de jugadores.

En el juego, tomamos el papel de salmones cuyo objetivo es remontar un río a contracorriente para desovar en el estuario al final del mismo. Cada jugador tiene fichas que representan a estos salmones, y a lo largo de la partida encontraremos distintos obstáculos como depredadores o barreras en el terreno que deberemos abordar de distintas formas para evitar que nuestros salmones sean devorados, siendo el objetivo final de la partida ser el jugador que lleve al mayor número de salmones al estuario en el menor tiempo posible, ambos factores influyendo en la puntuación final.

Además, como necesidades para tener la capacidad de jugar una partida con todas las posibilidades que ofrece el juego de mesa físico, nuestra aplicación web debe ser capaz de dar soporte a actividades como mover las fichas que pertenezcan al jugador actual, robar losetas de tablero de un mazo común cuando haga falta expandir el tablero, y permitir al jugador correspondiente rotarlas para colocarlas según prefiera o llevar el control de cuándo una amenaza del tablero hace que un jugador pierda salmones, entre otras.

Por tanto, nuestra aplicación debe ser capaz de dar a los jugadores las funcionalidades necesarias para que puedan crear usuarios individuales, jugar partidas completas con todas las posibilidades que ofrece el juego de mesa y, en nuestro caso para abordar el módulo opcional de estadísticas, consultar información diversa sobre las partidas que han jugado, así como ver los logros que han conseguido por cumplir ciertas condiciones que pueden ver en la pestaña correspondiente de la aplicación.



## Tipos de Usuarios / Roles

  - Administrador: usuario encargado de supervisar y controlar el funcionamiento de la aplicación, asegurando su eficiencia y seguridad. Dispone de privilegios especiales (véase vetar a otros usuarios no administradores, por ejemplo), siendo su responsabilidad asegurar el correcto funcionamiento del sistema.
  <br>
  - Jugador registrado: usuario con las capacidades de crear, jugar y espectar partidas, ver sus estadísticas, eliminar su cuenta e iniciar o cerrar sesión. La mayoría deberían corresponderse con este rol.
  <br>
  - Jugador no registrado: usuario con la única capacidad de espectar partidas y crear una cuenta (o iniciar sesión en una ya existente) para convertirse en un jugador registrado.


## Historias de Usuario

#### Historia 1

| H1         | Creación de cuenta del usuario.                                       |
|------------|---------------------------------------------------------------------- |
| Como:      | Jugador no registrado.                                                                          |
| Quiero:    | Poder darme de alta en el sistema creando una cuenta nueva.           |
| Para:      | Que el resto de usuarios puedan verme con un nombre reconocible, jugar partidas y poder acceder a mi cuenta desde otro dispositivo.                         |
| Prioridad: | Alta                                                                  |

![Mockup registro](../img/Registro.png)

<br><b>H1-Escenario 1:</b> creación de cuenta correctamente:

Dado un sistema en el que no existe un usuario registrado con el nombre “Gaster”. Un jugador que se disponga a crear una cuenta podrá acceder a la sección de registro de la página web, introducir en el campo “Nombre” la palabra “Gaster” y en el campo “Contraseña” deberá escribir un conjunto de caracteres con tamaño comprendido entre 4 y 20, que incluya al menos, una letra en minúscula y un número, por ejemplo “WinDing66”. Como resultado, se añadirá el jugador registrado a la base de datos y se iniciará sesión automáticamente y el usuario adquirirá los privilegios de su nuevo rol.

<br><b>H1-Escenario 2:</b> error en la creación de cuenta por usuario existente:

Dado un sistema en el que ya existe un usuario registrado llamado “Omori”, cuando se intente crear una cuenta con dicho nombre se lanzará un mensaje de error por pantalla indicando que este ya está en uso. En caso de que posteriormente se escriba otro nombre que no esté en la base de datos (por ejemplo: “Sunny”, para este caso) ocurrirá lo previsto en el H1-E1.

<br><b>H1-Escenario 3:</b> error en la creación de cuenta por contraseña inválida:

Dada una situación en la que un usuario intente registrarse con un nombre válido pero su contraseña no tenga un tamaño comprendido entre 4 y 20 o no tenga al menos una letra minúscula y un número, se lanzará un mensaje de error. En caso de que posteriormente se escriba otra contraseña que sí sea aceptable ocurrirá lo previsto en el H1-E1.

#### Historia 2

| H2         | Eliminación de la cuenta             |
|------------|--------------------------------------|
| Como:      | Usuario no registrado.                |
| Quiero:    | Poder borrar mi cuenta               |
| Para:      | Eliminar mis credenciales del sistema|
| Prioridad: | Alta                                 |

![Mockup](../img/eliminarcuenta.png)

<br><b>H2-Escenario 1:</b> eliminación correcta de la cuenta:

Dado un sistema con un usuario registrado cuyo nombre es ”Moscabestia salvaje”, en caso de que este jugador clique el botón de eliminar cuenta y confirme un pop-up afirmando que la acción es irreversible, las credenciales se borran correctamente del sistema, mostrando un mensaje que lo corrobora por pantalla.

<br><b>H2-Escenario 2:</b> eliminación fallida por no estar logueado:

Dado un sistema con un usuario registrado cuyo nombre es ”Sherma”, en caso de que un jugador que no haya iniciado sesión previamente trate de eliminar la cuenta, el sistema fallará en el borrado de las credenciales, imprimiendo un mensaje de error por pantalla.


#### Historia 3

| H3         | Edición de la cuenta de usuario            |
|------------|--------------------------------------|
| Como:      | Jugador registrado.                |
| Quiero:    | Poder editar mi perfil               |
| Para:      | Poder cambiar mis credenciales|
| Prioridad: | Media-alta                                 |

![Mockup](../img/edicionusuario.png)

<br><b>H3-Escenario 1:</b> edición correcta de cuenta del usuario:	
Dado un sistema con un usuario registrado cuyo nombre es “Moscabestia Salvaje”, si el mentado jugador inicia sesión y le da al botón de cuenta, se abre un panel con sus credenciales (nombre de usuario, contraseña, etc.) y un botón de edición al lado de cada una, proporcionando la posibilidad de modificar y guardar sus datos en cualquier momento.

<br><b>H3-Escenario 2:</b> edición fallida de cuenta del usuario por no estar logueado:
Si un usuario intenta acceder al panel de edición de datos de cuenta sin estar logueado en ningún perfil, el sistema abortará continuar la operación y se mostrará un mensaje de error por pantalla.

<br><b>H3-Escenario 3:</b> edición fallida de cuenta del usuario por usuario existente:
Dado un sistema en el que el usuario de nombre “Sherma” está logueado e intenta cambiar su nombre de usuario a un nombre de usuario ya existente, “Moscabestia Salvaje”, la acción será impedida y no llevará a cabo la operación.

<br><b>H3-Escenario 4:</b> edición fallida de cuenta del usuario porque la contraseña no cumple los requisitos:
Dado un sistema en el que el usuario está logueado e intenta cambiar su contraseña a otra que no cumple los requisitos mínimos (4-20 caracteres y, al menos una letra minúscula y un número), la acción se bloqueará y no se llevará a cabo la operación.

#### Historia 4

| H4         | Creación de partida            |
|------------|--------------------------------------|
| Como:      | Jugador registrado.                |
| Quiero:    | Poder crear una partida.               |
| Para:      | Otros jugadores puedan unirse y jugar con ellos.|
| Prioridad: | Alta                                 |

![Mockup](../img/CreateGame.jpeg)

<br><b>H4-Escenario 1:</b> creación correcta de partida:
Dado un sistema con un usuario registrado y logueado, si dicho usuario intenta crear una partida, se abre el panel para configurarla correctamente y se selecciona el número de jugadores (2-5), la modalidad, y la privacidad (una partida privada no sale en el listado de partidas públicas, y sólo pueden unirse jugadores que conozcan un identificador y una contraseña específicos). Al pulsar el botón de crear, se crea la partida con un identificador único mediante el cual otros jugadores pueden encontrarla y unirse (útil para jugar con amigos).

<br><b>H4-Escenario 2:</b> creación fallida de partida por no estar logueado:
Dado un sistema con un usuario que no está logueado, si el usuario intenta crear una partida, el sistema no llevará a cabo la operación y aparecerá una pantalla de inicio de sesión/registro en forma de pop-up.

<br><b>H4-Escenario 3:</b> creación fallida de partida por no cumplir requisitos de contraseña de sala:
Dado un sistema con un usuario registrado y logueado, si el usuario intenta crear una partida privada, la contraseña debe tener entre 3 y 16 caracteres. En caso contrario, se impedirá la creación de partida y se mostrará por pantalla un mensaje indicando esto mismo al jugador.

#### Historia 5

| H5         | Unión a una partida            |
|------------|--------------------------------------|
| Como:      | Jugador registrado.                |
| Quiero:    | Poder unirme a una partida ya existente.               |
| Para:      | Poder jugar con otros jugadores.|
| Prioridad: | Alta                                 |

![Mockup](../img/JoinLobby.jpeg)

<br><b>H5-Escenario 1:</b> unión correcta a la partida:
Dado un sistema con un usuario registrado y logueado, si el usuario intenta unirse a una partida (en la que aún quede espacio disponible), este se incorporará y podrá ver al resto de jugadores esperando para comenzar.

<br><b>H5-Escenario 2:</b> unión fallida a la partida por no estar logueado:
Dado un sistema con un usuario no logueado, si dicho jugador trata de unirse a una partida, el sistema se lo impedirá y se mostrará por pantalla un pop-up para que pueda registrarse o iniciar sesión.

<br><b>H5-Escenario 3:</b> unión fallida a la partida por límite de jugadores:
Dado un sistema con un usuario registrado y logueado, si este intenta unirse a una partida en la que se haya alcanzado el límite de jugadores, 5, el sistema se lo impedirá y no se unirá. Se mostrará por pantalla un mensaje informando de que la partida ya dispone del número máximo de jugadores.

#### Historia 6

| H6         | Espectar una partida           |
|------------|--------------------------------------|
| Como:      | Usuario, registrado o no.                |
| Quiero:    | Poder unirme a una partida existente como espectador.               |
| Para:      | Poder espectar la partida y observar su desarrollo.|
| Prioridad: | Media-alta                                 |

![Mockup](../img/spectateGame.png)

<br><b>H6-Escenario 1:</b> unión como espectador a una partida:
Dado un sistema, si un usuario (con sesión iniciada o sin ella) intenta unirse como espectador a una partida existente, este lo hará y podrá observar el desarrollo de la partida.


#### Historia 7

| H7         | Rotar/Colocar losetas de terreno            |
|------------|--------------------------------------|
| Como:      | Usuario registrado.                |
| Quiero:    | Poder colocar las losetas en el tablero en la orientación que prefiera.               |
| Para:      | Extender el tablero y poder continuar la partida.|
| Prioridad: | Alta                                 |

![Mockup](../img/TilePlacement.jpeg)

<br><b>H7-Escenario 1:</b> rotar/Colocar fichas de terreno:
Dada una partida de la que formen parte varios usuarios, si es el turno de alguno
de extender el tablero y ya ha robado losetas de terreno, debe ser capaz de rotar las losetas de 60º en 60º a la orientación que quiera y colocarla en la posición que prefiera.

#### Historia 8

| H8         | Movimiento de las fichas           |
|------------|--------------------------------------|
| Como:      | Usuario registrado.                |
| Quiero:    | Poder mover mis fichas en mi turno.               |
| Para:      | Jugar la partida.|
| Prioridad: | Alta                                 |

![Mockup](../img/UpstreamBoard.jpeg)

<br><b>H8-Escenario 1:</b> movimiento de las fichas:
Dada una partida de la que formen parte varios usuarios, cuando sea el turno de alguien debe ser capaz de usar los movimientos de los que dispone para desplazar las fichas que le pertenezcan, siendo las mismas afectadas por las losetas sobre las que se muevan. Asimismo, debe poder moverlas con el tipo de movimiento que desee (como se especifica en las reglas, nadar/saltar).


<br><b>H8-Escenario 2:</b> movimiento fallido de una ficha de otro jugador
Dada una partida de la que formen parte varios usuarios, ningún jugador debe poder mover las fichas que no le pertenezcan.

<br><b>H8-Escenario 3:</b> movimiento fallido de una ficha sobre un obstáculo del terreno
Dada una partida de la que formen parte varios jugadores, si un jugador no tiene puntos de movimientos suficientes para hacer que una de sus fichas supere un obstáculo, no se le debe dejar hacer ese movimiento.


#### Historia 9

| H9         | Visualización de usuarios            |
|------------|--------------------------------------|
| Como:      | Administrador.                |
| Quiero:    | Poder ver a todos los usuarios registrados en el sistema.               |
| Para:      | Gestionar el uso de la web.|
| Prioridad: | Alta                                 |

![Mockup](../img/UsuariosAdmin.jpeg)

<br><b>H9-Escenario 1:</b>visualización correcta de usuarios registrados:
Dado un sistema con un conjunto de usuarios registrados en la base de datos. Cuando un administrador seleccione la opción “Visualizar jugadores”, se mostrará en pantalla una lista con todos los usuarios existentes, incluyendo su nombre, fecha de registro y estado (activo/inactivo/vetado).

<br><b>H9-Escenario 2:</b> falta de usuarios registrados:
Dado un sistema vacío sin usuarios registrados. Cuando un administrador seleccione la opción “Visualizar jugadores”, se mostrará en pantalla un mensaje de error indicando que no existe contenido para mostrar

#### Historia 10

| H5         | Vetar usuarios.            |
|------------|--------------------------------------|
| Como:      | Administrador.                |
| Quiero:    | Poder vetar a un jugaros específico.               |
| Para:      | Gestionar el uso de la web.|
| Prioridad: | Media                                 |

![Mockup](../img/UsuariosAdmin.jpeg)

<br><b>H10-Escenario 1:</b> vetar usuario correctamente:
Dado un sistema en el que existe un usuario con el nombre “Ansu Fati”. Cuando un administrador acceda a la gestión de usuarios y seleccione la opción “Ban”, se eliminará la cuenta del jugador proporcionado de manera permanente.

<br><b>H10-Escenario 2:</b> error al intentar vetar a un usuario inexistente:
Dado un sistema en el que no existe un jugador de nombre “Don Emilio”. Cuando un administrador trate de vetar a dicho usuario, se mostrará por pantalla un mensaje indicando que el jugador proporcionado no se encuentra registrado en la base de datos.


#### Historia 11

| H11         | Creación de logros            |
|------------|--------------------------------------|
| Como:      | Administrador.                |
| Quiero:    | Crear nuevos logros para el juego.               |
| Para:      | Dar contenido a los usuarios.|
| Prioridad: | Baja                                 |

![Mockup](../img/CrearLogro.jpeg)

<br><b>H11-Escenario 1:</b> creación de logro correctamente:
Dado un sistema en el que un administrador quiera crear un nuevo logro, cuando este acceda a la sección “Achievements”, complete el formulario propuesto y pulse el botón “Save”, se añadirá el nuevo logro a la base de datos de manera que quede disponible para todos los jugadores registrados.

<br><b>H11-Escenario 2:</b> error al crear el logro por datos incompletos:
Dado un sistema en el que un administrador quiera crear un nuevo logro, cuando este acceda a la sección “Achievements”, si deja campos vacíos al tratar de guardar el formulario propuesto pulsando el botón “Save”, se imprimirá por pantalla el mensaje de error “Debe rellenar todos los campos”.

<br><b>H11-Escenario 3:</b> error al crear el logro por nombre duplicado:
Dado un sistema en el que el logro “Aguas Biliares” ya existe y en el que un administrador quiera crear un nuevo logro, cuando este acceda a la sección “Achievements”, si en el campo nombre vuelve a ingresar el mismo, al tratar de guardar el formulario propuesto pulsando el botón “Save”, se imprimirá por pantalla el mensaje de error “Existe un logro ya creado con el mismo nombre”.


#### Historia 12

| H12         | Edición de logros            |
|------------|--------------------------------------|
| Como:      | Administrador.                |
| Quiero:    | Editar los logros existentes del juego.               |
| Para:      | Solucionar errores y regular la dificultad.|
| Prioridad: | Baja                                 |

![Mockup](../img/EditarLogro.jpeg)

<br><b>H12-Escenario 1:</b> edición de logro correcta:
Dado un sistema en el que un administrador quiera editar un logro existente, cuando este acceda a la sección “Achievements”, complete el formulario propuesto y pulse el botón “Save”, se añadirá el logro editado a la base de datos de manera que quede disponible para todos los jugadores registrados.

<br><b>H12-Escenario 2:</b> error al editar el logro por datos incompletos:
Dado un sistema en el que un administrador quiera editar un logro existente, cuando este acceda a la sección “Achievements”, si deja campos vacíos al tratar de guardar el formulario propuesto pulsando el botón “Save”, se imprimirá por pantalla el mensaje de error “Debe rellenar todos los campos”.

<br><b>H12-Escenario 3:</b> error al editar el logro por nombre duplicado:
Dado un sistema en el que el logro “Aguas Biliares” ya existe y en el que un administrador quiera editar un logro existente, cuando este acceda a la sección “Achievements”, si en el campo ingresa el nombre “Aguas Biliares”, perteneciente a un logro existente, al tratar de guardar el formulario propuesto pulsando el botón “Save”, se imprimirá por pantalla el mensaje de error “Ya existe un logro con el mismo nombre”.

#### Historia 13

| H13         | Visualización de logros            |
|------------|--------------------------------------|
| Como:      | Jugador registrado.                |
| Quiero:    | Visualizar los logros que he completado.               |
| Para:      |Consultar mi progreso.|
| Prioridad: | Baja                                 |

![Mockup](../img/AchievementsScreen.jpeg)

<br><b>H13-Escenario 1:</b> visualización de logros correcta::
Dado un sistema en el que un usuario registrado y logueado quiera visualizar sus logros completados, cuando este clique el botón “Achievements” y acceda a la sección de logros completados, estos se mostrarán por pantalla.

<br><b>H13-Escenario 2:</b> visualización de logros correcta (lista vacía):
Dado un sistema en el que un usuario registrado y logueado quiera visualizar sus logros completados pero no tenga ninguno, cuando este clique el botón “Achievements” y acceda a la sección de logros completados, se mostrará un mensaje indicando que el jugador aún no ha completado ninguno.

#### Historia 14

| H14         | Consulta de salmones           |
|------------|--------------------------------------|
| Como:      | Jugador registrado.                |
| Quiero:    | Ver el número de salmones vivos de cada jugador de la partida.               |
| Para:      | Analizar el transcurso de la partida.|
| Prioridad: | Baja                                 |

![Mockup](../img/SalmonQuery.jpeg)

<br><b>H14-Escenario 1:</b> vista de los salmones vivos de cada jugador:
Dado un sistema en el que varios usuarios logueados están jugando una partida, cualquier jugador o espectador puede consultar los salmones restantes de cada uno de los integrantes al pulsar sobre el botón  “Marcador”, donde salen los salmones de cada jugador.

#### Historia 15

| H15         | Abandono de la partida            |
|------------|--------------------------------------|
| Como:      | Jugador registrado.                |
| Quiero:    | Poder abandonar una partida en curso.               |
| Para:      | No molestar al resto de jugadores cuando no puedo jugar.|
| Prioridad: | Media                                 |

![Mockup](../img/LeaveModal.jpeg)

<br><b>H15-Escenario 1:</b> Abandono de la partida correcto:
Dada una partida de la que formen parte varios usuarios, si uno de ellos decide abandonar la partida debe poder hacerlo sin que el resto de jugadores sean afectados, siendo eliminadas todas sus fichas de salmón y pudiéndose el continuar con el juego con normalidad.

#### Historia 16

| H16         | Elección de ficha en loseta de garza            |
|------------|--------------------------------------|
| Como:      | Jugador registrado.                |
| Quiero:    | Poder elegir de qué ficha se me retira un salmón.               |
| Para:      | Seguir las reglas del juego.|
| Prioridad: | Alta                                 |

![Mockup](../img/TokenSelection.jpeg)

<br><b>H16-Escenario 1:</b> Elección de ficha en loseta de garza:
Dada una partida de la que formen parte varios usuarios, si al final del turno de un usuario tiene varias fichas en una sola loseta de garza, debe ser capaz de elegir cual es la que perderá un salmón.


## Diagrama conceptual del sistema
![uml](../img/uml.png)

## Reglas de Negocio

<b>RN 1: Jugadores máximos y mínimos</b>

La partida no puede tener más de 5 jugadores ni menos de 2. Por ejemplo, si un sexto jugador trata de unirse a una partida que ya cuenta con 5 participantes, se rechazará el intento y será redirigido a la página de inicio tras mostrar un mensaje de error.

Ejemplo: se busca una partida en la que 5 jugadores con nombres “player1”, “player2”, “player3”, “player4”, “player5”, van a jugar en la misma sala. Un usuario con nombre “player6” intenta unirse a la partida. El sistema debe lanzar un mensaje de error indicando que se superó la capacidad máxima. 

<b>RN 2: Turnos de movimiento</b>

Un jugador no puede realizar movimientos fuera de su turno. 

Ejemplo: si es el turno del jugador “Balón D’Or”, el jugador “eu farei” no puede nadar, saltar ni colocar ficha.

<b>RN 3: Abandono de partida</b>

Si un jugador abandona una partida en curso, el sistema debe registrar la salida y ajustar el turno o estado de la partida según las reglas del juego.

Ejemplo: sea una partida de 4 jugadores, el jugador “meVoyTengoPrisa” abandona la partida. Ese jugador quedará automáticamente en última posición. La partida seguiría de manera normal.

<b>RN 4: Visualización de partida</b>

Un jugador debe poder visualizar el tablero para poder realizar los movimientos que él desee así como ver los movimientos de los demás jugadores.

Ejemplo: al iniciar la partida, se muestra el tablero con las losetas correspondientes así como las casillas de salmón de cada jugador. La vista se actualizará visualmente con cada cambio tanto en el tablero como en la posición de las fichas de salmón.

<b>RN 5: Partidas concurrentes</b>

Un jugador no debe poder unirse a 2 partidas al mismo tiempo, en caso de intentar hacerlo se le debe mostrar un mensaje de error negándole la entrada a la partida que solicitó más tarde.

Ejemplo: un jugador con el nombre “Sans” está jugando una partida. Sin embargo, le da al botón para buscar e iniciar otra partida sin acabar la que ya está jugando. El sistema lanza un mensaje de error diciendo que se debe acabar o abandonar la partida en curso para iniciar una nueva.

<b>RN 6: Abandono en la sala de espera</b>

Si un jugador abandona una partida antes de ser empezada, su plaza quedará libre y podrá ser ocupada por otro nuevo jugador.

Ejemplo: un jugador con nombre “PedroSanchez” está en lista de espera para iniciar una partida, en la que hay 4 jugadores en espera. No obstante, antes de empezar la partida pierde la conexión debido a un apagón eléctrico. Por tanto pasarían a ser 3 jugadores en espera dejando 2 vacantes vacías.

<b>RN 7: Unión a una partida en curso</b>

En una partida en curso, no pueden entrar nuevos jugadores a la partida.

Ejemplo: un jugador con nombre de usuario “LlegoTarde” intenta unirse a una partida que ya va por el turno 3. Al intentarlo saldrá un mensaje de error en el que se indica que la partida ya está en curso y que si quiere jugar debe buscar una que aún no empiece. 

<b>RN 8: Avance del tablero</b>

El sistema debe ser capaz de retirar la última hilera de losetas del tablero (a excepción del primer turno) al final de cada ronda, así como de colocar la casilla del final cuando acaben las losetas del mazo.

Ejemplo: cuando acaba el turno, el sistema retira la última hilera de losetas de manera automática. A su vez cuando sea el momento de colocar la hilera final, el sistema lo sabrá y lo colocará de manera automática.

<b>RN 9: Eliminación de salmones</b>

El sistema debe ser capaz de cambiar o eliminar casillas de salmón a los jugadores de manera automática si se dan las condiciones necesarias para ello.

Ejemplo: si el jugador “Falco” tiene al final de su turno dos fichas de salmón doble en una sola loseta de garza y una ficha de salmón en la última hilera del tablero, una de las fichas que hay en la loseta de garza se convertirá en salmón individual al final de su turno, y se debe eliminar la ficha que queda en la loseta que se retira al final de la ronda.

<b>RN 10: Victoria por eliminación</b>

Si la partida se queda con un jugador, el sistema debe dar al jugador restante como ganador, así como finalizar la partida.

Ejemplo: los jugadores “Norris4” y “Verstappen1” están jugando una partida de 2 jugadores. El jugador “Norris4” abandona la partida, por lo que el procedimiento de la partida se aborta, dando a “Verstappen1” como único jugador restante como ganador. 

<b>RN 11: Cálculo de puntuaciones</b>

El sistema debe ser capaz de calcular la puntuación final de cada jugador al final de la partida, en función de las fichas de salmón que disponga en las casillas finales. La hilera de desove tiene 5 posiciones, siendo la puntuación de cada casilla proporcional al número de profundidad que alcanzó la ficha de salmón. La fórmula del cálculo es:

∑₍ᵢ₌₁₎⁵ (i*numeroSalmonesEnCasilla)

Ejemplo: el jugador que lleva las fichas de salmón verdes finalizó la partida con 1 salmón en la primera casilla de desove, 0 en la segunda, 4 en la tercera, 3 en la cuarta y 0 en la última. La puntuación sería 1*1 + 2*0 + 3*4 + 4*3 + 5*0 = 25.

<b>RN 12: Volteo de losetas de águila</b>

Cuando un jugador active el efecto del águila y el sistema le retire un salmón, esa loseta debe cambiarse por una de río.

Ejemplo: el jugador que controla las fichas de salmón azules activa el efecto del águila aplicándose, tras hacer su efecto, el sistema cambia la loseta del águila por una loseta vacía.

<b>RN 13: Límite de movimientos</b>

El sistema debe llevar un conteo de cuántos movimientos le quedan al jugador en su turno, prohibiendole jugadas que excedan los movimientos que le quedan.

Ejemplo: un jugador ha gastado 4 de sus 5 puntos de movimiento en un turno. El jugador trata de realizar un salto que consume 2 puntos de movimiento. El sistema prohibirá ese movimiento al superar el límite de 5 puntos. 

<b>RN 14: Movimientos ilegales</b>

El sistema debe prohibir el movimiento a casillas no adyacentes o anteriores a la inicial (por tanto jugadas ilegales).

Ejemplo: un jugador intenta mover una casilla de salmón hacia atrás para evitar una amenaza posterior. El sistema designará ese movimiento como ilegal y no dejará al usuario ejecutarlo.

<b>RN 15: Control de la prioridad</b>

El sistema debe saber qué jugador es el que tiene la prioridad (el que empieza jugando y coloca las losetas) así como pasar la prioridad al siguiente jugador al final de cada turno.

Ejemplo: el jugador “player1” tiene la prioridad para el primer turno. Al acabar la ronda se pasará a “player2”, luego a “player3” y así sucesivamente.

<b>RN 16: Eliminación por inactividad</b>

Si un jugador tarda más de 2 minutos en realizar sus jugadas y pasar el turno, se considerará usuario inactivo y el sistema le expulsará de la partida.

Ejemplo: al jugador ”La33DelNano” le toca mover sus fichas de salmón al ser su turno. Sin embargo no mueve ninguna de sus fichas en los 2 siguientes minutos de juego. El sistema lo considera inactivo expulsándolo de la partida y cediendo el turno al siguiente jugador.

<b>RN 17: Eliminación de fichas por abandono</b>

En caso de que un jugador abandone la partida, todas sus casillas de salmón serán retiradas.

Ejemplo: el jugador de fichas rojas abandona la partida. El sistema se encargará de eliminar las fichas de salmón que tuviera presente en el tablero.

<b>RN 18: Turnos de tablero</b>

Un jugador no podrá colocar losetas en un turno ajeno al suyo.

Ejemplo: el jugador de fichas negras intenta mover una de sus fichas de salmón pese a ser turno del jugador de fichas rojas. El sistema le deniega la acción al jugador negro al no ser su turno.

<b>RN 19: Sorteo de prioridad</b>

El jugador que empiece con la prioridad será sorteado de manera justa y equitativa al principio de cada partida.

Ejemplo: al inicio de la partida el sistema sortea entre todos los jugadores el orden de prioridades a lo largo de la partida. La probabilidad de que cada jugador sea el que empiece es de 100/N% siendo N el número de jugadores.

<b>RN 20: Capacidad por loseta</b>

el sistema debe evitar que las losetas excedan su capacidad máxima, considerándose jugada ilegal. Las losetas tienen una capacidad de N, siendo N el número de jugadores.

Ejemplo: en una partida de 5 jugadores hay una loseta en la que ya hay 5 salmones (que no fichas de salmón). El jugador de fichas verdes tiene a esa loseta de 5 salmones como adyacente y los puntos de movimiento necesarios para desplazar una de sus fichas a esa loseta. Sin embargo el sistema deniega la jugada al sobrepasar la capacidad máxima.

<b>RN 21: Movimiento en casillas de desove</b>

El sistema debe avanzar cada ficha de salmón que llegue al desove en 1 posición al final de cada turno. Estos movimientos no gastan puntos de movimientos en los turnos de cada jugador.

Ejemplo: al finalizar una ronda, el sistema avanza automáticamente las fichas de salmón en una unidad, siendo ajeno al turno de cualquier jugador, formando parte de acciones entre rondas.

 <b>RN 22: Fin de la partida</b>

El sistema debe finalizar la partida cuando haya alguna ficha de salmón en la última casilla de desove.

Ejemplo: el jugador de fichas azules consigue llegar al final de una ronda a la última loseta de desove. El sistema lo detecta parando la partida sin llegar a jugar el siguiente turno, pasando al cálculo de puntuaciones

 <b>RN 23: Paso de ronda</b>

El sistema debe pasar de ronda cuando todos los jugadores hayan jugado su turno.

Ejemplo: cuando hayan pasado N turnos, siendo N el número de jugadores, el sistema sumará 1 a la ronda tras realizar todos los cambios a la partida independiente a los turnos de los jugadores.

<b>RN 24: Robo del mazo de losetas</b>

El sistema debe poder robar losetas del montón de losetas al final de cada ronda y mostrarlas al usuario para que posteriormente él pueda colocarlas.

Ejemplo: al finalizar el turno de cada jugador, el sistema elige 3 losetas de manera aleatoria del montón, y se las muestra al usuario que tenga la prioridad al turno siguiente.

<b>RN 25: Sorteo de colores al inicio de la partida</b>

El sistema debe asignar aleatoriamente a cada jugador de una partida uno de los siguientes colores "rojo, azul, verde, amarillo y negro" sin poder repetir el mismo entre varios usuarios.

Ejemplo: una partida tiene a los jugadores "Pikachu", "Bulbasaur", "Squirtle", "Charmander" y "Raticate", de manera que, aleatoriamente, dse otorga a cada integrante un color, en este caso, "Pikachu" será el jugador amarillo, "Bulbasaur" el verde, "Squirtle" el azul, "Charmander" el rojo y "Raticate" el negro.

## Planificación Sprints Posteriores

| Tipo | Elemento | Asignación | Sprint |
|------|-----------|------------|--------|
| HU | 1  | - | 1 |
| HU | 2 | - | 1 |
| HU | 3  | Mario, George | 2 |
| HU | 4 | Mario, Carlos R. | 2 |
| HU | 5 | Carlos V., Daniel | 2 |
| HU | 6 | Emilio, George | 2 |
| HU | 7  | Mario, Daniel | 2 |
| HU | 8  | Carlos R., George | 2 |
| HU | 9  | Carlos V., Emilio | 2 |
| HU | 10 | Mario, George | 3 |
| HU | 11 | Carlos V., Carlos R. | 3 |
| HU | 12 | Daniel, Emilio | 3 |
| HU | 13 | Mario, Emilio | 3 |
| HU | 14 | Carlos R., Daniel | 3 |
| HU | 15 | Carlos V., George | 3 |
| HU | 16 | Mario, Daniel | 4 |
| RN | 1 | Carlos R., George | 4 |
| RN | 2 | Carlos V., Emilio | 4 |
| RN | 3 | Mario, Carlos R. | 4 |
| RN | 4 | Daniel, George | 4 |
| RN | 5 | Carlos V., Daniel | 4 |
| RN | 6 | Emilio, George | 4 |
| RN | 7 | Mario, Emilio | 2 |
| RN | 8 | Carlos R., Daniel | 2 |
| RN | 9 | Carlos V., George | 2 |
| RN | 10 | Mario, Carlos V. | 2 |
| RN | 11 | Carlos R., Emilio | 2 |
| RN | 12 | Daniel, George | 2 |
| RN | 13 | Mario, Carlos R. | 3 |
| RN | 14 | Carlos V., Daniel | 3 |
| RN | 15 | Emilio, George | 3 |
| RN | 16 | Mario, George | 3 |
| RN | 17 | Carlos V., Carlos R. | 3 |
| RN | 18 | Daniel, Emilio | 3 |
| RN | 19 | Mario, Emilio | 4 |
| RN | 20 | Carlos R., Daniel | 4 |
| RN | 21 | Carlos V., George | 4 |
| RN | 22 | Mario, Carlos V. | 4 |
| RN | 23 | Carlos R., Emilio | 4 |
| RN | 24 | Daniel, George | 4 |
| RN | 25 | Mario, Carlos R. | 4 |
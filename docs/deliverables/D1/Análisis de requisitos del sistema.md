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
![Mockup registro](../img/Registro.png)
| H1         | Creación de cuenta del usuario.                                       |
|------------|---------------------------------------------------------------------- |
| Como:      | Jugador no registrado.                                                                          |
| Quiero:    | Poder darme de alta en el sistema creando una cuenta nueva.           |
| Para:      | Que el resto de usuarios puedan verme con un nombre reconocible, jugar partidas y poder acceder a mi cuenta desde otro dispositivo.                         |
| Prioridad: | Alta                                                                  |

<br><b>H1-Escenario 1:</b> Creación de cuenta correctamente:

Dado un sistema en el que no existe un usuario registrado con el nombre “Gaster”. Un jugador que se disponga a crear una cuenta podrá acceder a la sección de registro de la página web, introducir en el campo “Nombre” la palabra “Gaster” y en el campo “Contraseña” deberá escribir un conjunto de caracteres con tamaño comprendido entre 4 y 20, que incluya al menos, una letra en minúscula y un número, por ejemplo “WinDing66”. Como resultado, se añadirá el jugador registrado a la base de datos y se iniciará sesión automáticamente y el usuario adquirirá los privilegios de su nuevo rol.

<br><b>H1-Escenario 2:</b>Error en la creación de cuenta por usuario existente:

Dado un sistema en el que ya existe un usuario registrado llamado “Omori”, cuando se intente crear una cuenta con dicho nombre se lanzará un mensaje de error por pantalla indicando que este ya está en uso. En caso de que posteriormente se escriba otro nombre que no esté en la base de datos (por ejemplo: “Sunny”, para este caso) ocurrirá lo previsto en el H1-E1.

<br><b>H1-Escenario 3:</b>Error en la creación de cuenta por contraseña inválida:

Dada una situación en la que un usuario intente registrarse con un nombre válido pero su contraseña no tenga un tamaño comprendido entre 4 y 20 o no tenga al menos una letra minúscula y un número, se lanzará un mensaje de error. En caso de que posteriormente se escriba otra contraseña que sí sea aceptable ocurrirá lo previsto en el H1-E1.

#### Historia 2
![Mockup](../img/eliminarcuenta.png)

| H2         | Eliminación de la cuenta             |
|------------|--------------------------------------|
| Como:      | usuario no registrado                |
| Quiero:    | Poder borrar mi cuenta               |
| Para:      | Eliminar mis credenciales del sistema|
| Prioridad: | Alta                                 |


<br><b>H2-Escenario 1:</b> Eliminación correcta de la cuenta:

Dado un sistema con un usuario registrado cuyo nombre es ”Moscabestia salvaje”, en caso de que este jugador clique el botón de eliminar cuenta y confirme un pop-up afirmando que la acción es irreversible, las credenciales se borran correctamente del sistema, mostrando un mensaje que lo corrobora por pantalla.

<br><b>H2-Escenario 2:</b> Eliminación fallida por no estar logueado:

Dado un sistema con un usuario registrado cuyo nombre es ”Sherma”, en caso de que un jugador que no haya iniciado sesión previamente trate de eliminar la cuenta, el sistema fallará en el borrado de las credenciales, imprimiendo un mensaje de error por pantalla.


#### Historia 3
![Mockup](../img/edicionusuario.png)
| H3         | Edición de la cuenta de usuario            |
|------------|--------------------------------------|
| Como:      | jugador registrado.                |
| Quiero:    | Poder editar mi perfil               |
| Para:      | Poder cambiar mis credenciales|
| Prioridad: | Media alta                                 |

<br><b>H3-Escenario 1:</b> Edición correcta de cuenta del usuario:	
Dado un sistema con un usuario registrado cuyo nombre es “Moscabestia Salvaje”, si el mentado jugador inicia sesión y le da al botón de cuenta, se abre un panel con sus credenciales (nombre de usuario, contraseña, etc.) y un botón de edición al lado de cada una, proporcionando la posibilidad de modificar y guardar sus datos en cualquier momento.

<br><b>H3-Escenario 2:</b> Edición fallida de cuenta del usuario por no estar logueado:
Si un usuario intenta acceder al panel de edición de datos de cuenta sin estar logueado en ningún perfil, el sistema abortará continuar la operación y se mostrará un mensaje de error por pantalla.

<br><b>H3-Escenario 3:</b> Edición fallida de cuenta del usuario por usuario existente:
Dado un sistema en el que el usuario de nombre “Sherma” está logueado e intenta cambiar su nombre de usuario a un nombre de usuario ya existente, “Moscabestia Salvaje”, la acción será impedida y no llevará a cabo la operación.

<br><b>H3-Escenario 4:</b> Edición fallida de cuenta del usuario porque la contraseña no cumple los requisitos:
Dado un sistema en el que el usuario está logueado e intenta cambiar su contraseña a otra que no cumple los requisitos mínimos (4-20 caracteres y, al menos una letra minúscula y un número), la acción se bloqueará y no se llevará a cabo la operación.


## Diagrama conceptual del sistema
![uml](../img/uml.png)

## Reglas de Negocio
### R-< X > < Nombre Regla de negocio >
_< Descripción de la restricción a imponer >_

_Ej:_ 
### R1 – Diagnósticos imposibles
El diagnóstico debe estar asociado a una enfermedad que es compatible con el tipo de mascota de su visita relacionada. Por ejemplo, no podemos establecer como enfermedad diagnosticada una otitis cuando la visita está asociada a una mascota que es un pez, porque éstos no tienen orejas ni oídos (y por tanto no será uno de los tipos de mascota asociados a la enfermedad otitis en el vademecum).

…

_Muchas de las reglas del juego se transformarán en nuestro caso en reglas de negocio, por ejemplo, “la carta X solo podrá jugarse en la ronda Y si en la ronda anterior se jugó la carta Z”, o “en caso de que un jugador quede eliminado el turno cambia de sentido”_



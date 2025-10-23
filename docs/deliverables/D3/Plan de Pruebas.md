# Plan de Pruebas

**Asignatura:** Diseño y Pruebas (Grado en Ingeniería del Software, Universidad de Sevilla)  
**Curso académico:** <!-- p.ej., 2025/2026 -->  
**Grupo/Equipo:** <!-- p.ej., L4-03 Equipo 33 -->  
**Nombre del proyecto:** <!-- p. ej. Petris -->  
**Repositorio:** <!-- URL del repo -->  
**Integrantes (máx. 6):** <!-- Nombre Apellidos (US-Id / correo @us.es) -->


## 1. Introducción

Este documento describe el plan de pruebas para el proyecto **[Nombre del Proyecto]** desarrollado en el marco de la asignatura **Diseño y Pruebas 1** por el grupo **LX-XY**. El objetivo del plan de pruebas es garantizar que el software desarrollado cumple con los requisitos especificados en las historias de usuario y que se han realizado las pruebas necesarias para validar su funcionamiento.

## 2. Alcance

El alcance de este plan de pruebas incluye:

- Pruebas unitarias.
  - Pruebas unitarias de backend incluyendo pruebas servicios o repositorios
  - Pruebas unitarias de frontend: pruebas de las funciones javascript creadas en frontend.
  - Pruebas unitarias de interfaz de usuario. Usan la interfaz de  usuario de nuestros componentes frontend.
- Pruebas de integración.  En nuestro caso principalmente son pruebas de controladores que también se ejecutarán mediante JUnit.

## 3. Estrategia de Pruebas

### 3.1 Tipos de Pruebas

#### 3.1.1 Pruebas Unitarias
Las pruebas unitarias se realizarán para verificar el correcto funcionamiento de los componentes individuales del software. Se utilizarán herramientas de automatización de pruebas como **JUnit** en backend y jest en frontend.

#### 3.1.2 Pruebas de Integración
Las pruebas de integración se enfocarán en evaluar la interacción entre los distintos módulos o componentes del sistema, nosotros las realizaremos a nivel de API, probando nuestros controladores Spring.

## 4. Herramientas y Entorno de Pruebas

### 4.1 Herramientas
- **Maven**: Gestión de dependencias y ejecución de las pruebas.
- **JUnit**: Framework de pruebas unitarias.
- **Jacoco**: Generación de informes de cobertura de código. Si se ejecuta el comando de maven install, se copiará el informe de cobertura a la subcarpeta del repositorio /docs/deliverables/D3/coverage (puede visualizarse pulsando en el fichero index.html de dicho directorio).
- **Allure**: Generación de informes de estado de las últimas ejecuciones de las pruebas. Permite agrupar las pruebas por módulo/épica y feature. Si se ejecuta el comando de maven install, se copiará el informe de estado a la subcarpeta del repositorio /docs/deliverables/D3/status (puede visualizarse pulsando en el fichero index.html de dicho directorio).
- **Jest**: Framework para pruebas unitarias en javascript.
- **React-test**: Librería para la creación de pruebas unitarias de componentes React.

### 4.2 Entorno de Pruebas
Las pruebas se ejecutarán en el entorno de desarrollo y, eventualmente, en el entorno de pruebas del servidor de integración continua.

## 5. Planificación de Pruebas
### 5.1 Estado y trazadibilidad de Pruebas por Módulo y Épica

El informe de estado de las pruebas (con trazabilidad de éstas hacia los módulos y las épicas/historias de usaurio) se encuentra [aquí](
https://gii-is-dp1.github.io/group-project-seed/deliverables/D3/status/#behaviors).

### 5.2 Cobertura de Pruebas

El informe de cobertura de pruebas se puede consultar [aquí](
https://gii-is-dp1.github.io/group-project-seed/deliverables/D3/coverage/).



*Nota importante para el alumno*: A la hora de entregar el proyecto, debes modificar la url para que esté asociada al respositorio concreto de tu proyecto. Date cuenta de que ahora mismo apunta al repositorio _gii-is-DP1/group-project-seed_.


| Historia de Usuario | Prueba | Descripción | Estado |Tipo |
|---------------------|--------|-------------|--------|--------|
| HU-01: Creación de cuenta de usuario (Frontend) | [UTB-1:TestCreateAccountSuccess](https://github.com//gii-is-DP1/group-project-seed/blob/main/src/test/java/es/us/dp1/lx_xy_24_25/your_game_name/auth/AuthControllerTest.java) | El usuario crea una cuenta con éxito | Por implementar | Unitaria en backend de controlador aislaada |
| HU-01: Creación de cuenta de usuario (Frontend) | [UTB-2:TestCreateAccountErrorUser](https://github.com//gii-is-DP1/group-project-seed/blob/main/src/test/java/es/us/dp1/lx_xy_24_25/your_game_name/auth/AuthControllerTest.java) | No se puede crear la cuenta porque el usuario ya existe.| Por implementar | Unitaria en frontend de controlador aislaada |
| HU-01: Creación de cuenta de usuario (Frontend) | [UTB-3:TestCreateAccountErrorPassword](https://github.com//gii-is-DP1/group-project-seed/blob/main/src/test/java/es/us/dp1/lx_xy_24_25/your_game_name/auth/AuthControllerTest.java) | No se puede crear la cuenta porque la contraseña no cumple las restricciones. | Por implementar | Unitaria en frontend de controlador aislaada |
| HU-01: Creación de cuenta de usuario (Backend) |   [UTB-4:TestCreateAccountSuccess](https://github.com//gii-is-DP1/group-project-seed/blob/main/src/test/java/es/us/dp1/lx_xy_24_25/your_game_name/auth/AuthControllerTest.java) | El usuario crea una cuenta con éxito. | Por implementar | Unitaria en backend de controlador aislaada |
| HU-01: Creación de cuenta de usuario (Backend) | [UTB-5:TestCreateAccountErrorUser](https://github.com//gii-is-DP1/group-project-seed/blob/main/src/test/java/es/us/dp1/lx_xy_24_25/your_game_name/auth/AuthControllerTest.java) | No se puede crear la cuenta porque el usuario ya existe.| Por implementar | Unitaria en backend de controlador aislaada |
| HU-01: Creación de cuenta de usuario (Backend) | [UTB-6:TestCreateAccountErrorPassword](https://github.com//gii-is-DP1/group-project-seed/blob/main/src/test/java/es/us/dp1/lx_xy_24_25/your_game_name/auth/AuthControllerTest.java) | No se puede crear la cuenta porque la contraseña no cumple las restricciones. | Por implementar | Unitaria en backend de controlador aislaada |
| HU-02: Eliminación de cuenta de usuario (Backend) | [UTB-7:TestDeleteAccountSuccess](https://github.com//gii-is-DP1/group-project-seed/blob/main/src/test/java/es/us/dp1/lx_xy_24_25/your_game_name/auth/AuthServiceTest.java) | La cuenta se elimina con éxito del sistema. | Por implementar |Unitaria en frontend a nivel de Servicio, prueba social incluyendo a la BD y los repositorios. |
| HU-02: Eliminación de cuenta de usuario (Backend) | [UTB-8:TestDeleteAccountError](https://github.com//gii-is-DP1/group-project-seed/blob/main/src/test/java/es/us/dp1/lx_xy_24_25/your_game_name/auth/AuthServiceTest.java) | No se puede borrar la cuenta porque el usuario no está logueado. | Por implementar |Unitaria en backend a nivel de Servicio, prueba social incluyendo a la BD y los repositorios. |
| HU-03: Edición de cuenta de usuario (Backend) | [UTB-9:TestEditAccountSuccess](https://github.com//gii-is-DP1/group-project-seed/blob/main/src/test/java/es/us/dp1/lx_xy_24_25/your_game_name/auth/AuthServiceTest.java) | La cuenta se ha editado con éxito. | Por implementar |Unitaria en backend a nivel de Servicio, prueba social incluyendo a la BD y los repositorios. |
| HU-03: Edición de cuenta de usuario (Backend) | [UTB-10:TestEditAccountErrorLoguedIn](https://github.com//gii-is-DP1/group-project-seed/blob/main/src/test/java/es/us/dp1/lx_xy_24_25/your_game_name/auth/AuthServiceTest.java) | No se puede editar la cuenta porque el usuario no esta logueado. | Por implementar |Unitaria en backend a nivel de Servicio, prueba social incluyendo a la BD y los repositorios. |
| HU-03: Edición de cuenta de usuario (Backend) | [UTB-11:TestEditAccountErrorExistingUser](https://github.com//gii-is-DP1/group-project-seed/blob/main/src/test/java/es/us/dp1/lx_xy_24_25/your_game_name/auth/AuthServiceTest.java) | El usuario al que se ha editado la cuenta ya existe en el sistema. | Por implementar |Unitaria en backend a nivel de Servicio, prueba social incluyendo a la BD y los repositorios. |
| HU-03: Edición de cuenta de usuario (Backend) | [UTB-12:TestEditAccountErrorPassword](https://github.com//gii-is-DP1/group-project-seed/blob/main/src/test/java/es/us/dp1/lx_xy_24_25/your_game_name/auth/AuthServiceTest.java) | No se puede editar porque la contraseña indicada es inválida. | Por implementar |Unitaria en backend a nivel de Servicio, prueba social incluyendo a la BD y los repositorios. |
| HU-03: Edición de cuenta de usuario (Frontend) | [UTB-13:TestEditAccountSuccess](https://github.com//gii-is-DP1/group-project-seed/blob/main/src/test/java/es/us/dp1/lx_xy_24_25/your_game_name/auth/AuthServiceTest.java) | La cuenta se ha editado con éxito. | Por implementar |Unitaria en frontend a nivel de Servicio, prueba social incluyendo a la BD y los repositorios. |
| HU-03: Edición de cuenta de usuario (Frontend) | [UTB-14:TestEditAccountErrorLoguedIn](https://github.com//gii-is-DP1/group-project-seed/blob/main/src/test/java/es/us/dp1/lx_xy_24_25/your_game_name/auth/AuthServiceTest.java) | No se puede editar la cuenta porque el usuario no esta logueado. | Por implementar |Unitaria en frontend a nivel de Servicio, prueba social incluyendo a la BD y los repositorios. |
| HU-03: Edición de cuenta de usuario (Frontend) | [UTB-15:TestEditAccountErrorExistingUser](https://github.com//gii-is-DP1/group-project-seed/blob/main/src/test/java/es/us/dp1/lx_xy_24_25/your_game_name/auth/AuthServiceTest.java) | El usuario al que se ha editado la cuenta ya existe en el sistema. | Por implementar |Unitaria en frontend a nivel de Servicio, prueba social incluyendo a la BD y los repositorios. |
| HU-03: Edición de cuenta de usuario (Frontend) | [UTB-16:TestEditAccountErrorPassword](https://github.com//gii-is-DP1/group-project-seed/blob/main/src/test/java/es/us/dp1/lx_xy_24_25/your_game_name/auth/AuthServiceTest.java) | No se puede editar porque la contraseña indicada es inválida. | Por implementar |Unitaria en frontend a nivel de Servicio, prueba social incluyendo a la BD y los repositorios. |
| HU-04: Creación de partida (Backend) | [UTB-17:TestCreateMatchSuccess](https://github.com//gii-is-DP1/group-project-seed/blob/main/src/test/java/es/us/dp1/lx_xy_24_25/your_game_name/auth/AuthServiceTest.java) | Partida creada con éxito. | Por implementar |Unitaria en backend a nivel de Servicio, prueba social incluyendo a la BD y los repositorios. |
| HU-04: Creación de partida (Backend) | [UTB-18:TestCreateMatchErrorLoguedIn](https://github.com//gii-is-DP1/group-project-seed/blob/main/src/test/java/es/us/dp1/lx_xy_24_25/your_game_name/auth/AuthServiceTest.java) | No se puede crear partida porque el usuario no está logueado. | Por implementar |Unitaria en backend a nivel de Servicio, prueba social incluyendo a la BD y los repositorios. |
| HU-04: Creación de partida (Backend) | [UTB-19:TestCreatePasswordError](https://github.com//gii-is-DP1/group-project-seed/blob/main/src/test/java/es/us/dp1/lx_xy_24_25/your_game_name/auth/AuthServiceTest.java) | No se puede crear una partida privada porque la contraseña no cumple las condiciones mínimas necesarias. | Por implementar |Unitaria en backend a nivel de Servicio, prueba social incluyendo a la BD y los repositorios. |
| HU-04: Creación de partida (Frontend) | [UTB-20:TestCreateMatchSuccess](https://github.com//gii-is-DP1/group-project-seed/blob/main/src/test/java/es/us/dp1/lx_xy_24_25/your_game_name/auth/AuthServiceTest.java) | Partida creada con éxito. | Por implementar |Unitaria en frontend a nivel de Servicio, prueba social incluyendo a la BD y los repositorios. |
| HU-04: Creación de partida (Frontend) | [UTB-21:TestCreateMatchErrorLoguedIn](https://github.com//gii-is-DP1/group-project-seed/blob/main/src/test/java/es/us/dp1/lx_xy_24_25/your_game_name/auth/AuthServiceTest.java) | No se puede crear partida porque el usuario no está logueado. | Por implementar |Unitaria en frontend a nivel de Servicio, prueba social incluyendo a la BD y los repositorios. |
| HU-04: Creación de partida (Frontend) | [UTB-22:TestCreatePasswordError](https://github.com//gii-is-DP1/group-project-seed/blob/main/src/test/java/es/us/dp1/lx_xy_24_25/your_game_name/auth/AuthServiceTest.java) | No se puede crear una partida privada porque la contraseña no cumple las condiciones mínimas necesarias. | Por implementar |Unitaria en frontend a nivel de Servicio, prueba social incluyendo a la BD y los repositorios.  |
| HU-05: Unión a una partida (Backend) | [UTB-23:TestJoinMatchSuccess](https://github.com//gii-is-DP1/group-project-seed/blob/main/src/test/java/es/us/dp1/lx_xy_24_25/your_game_name/auth/AuthServiceTest.java) | El jugador se ha unido a la partida con éxito. | Por implementar |Unitaria en backend a nivel de Servicio, prueba social incluyendo a la BD y los repositorios. |
| HU-05: Unión a una partida (Backend) | [UTB-24:TestJoinMatchNotLoguedIn](https://github.com//gii-is-DP1/group-project-seed/blob/main/src/test/java/es/us/dp1/lx_xy_24_25/your_game_name/auth/AuthServiceTest.java) | El jugador no se puede unir a la partida porque no está logueado. | Por implementar |Unitaria en backend a nivel de Servicio, prueba social incluyendo a la BD y los repositorios. |

## 6. Criterios de Aceptación

- Todas las pruebas unitarias deben pasar con éxito antes de la entrega final del proyecto.
- La cobertura de código debe ser al menos del 70%.
- No debe haber fallos críticos en las pruebas de integración y en la funcionalidad.

## 7. Conclusión

Este plan de pruebas establece la estructura y los criterios para asegurar la calidad del software desarrollado. Es responsabilidad del equipo de desarrollo y pruebas seguir este plan para garantizar la entrega de un producto funcional y libre de errores.

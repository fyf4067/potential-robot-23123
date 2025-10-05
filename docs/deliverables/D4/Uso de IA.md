# Documentación del Uso de IA en el Proyecto
**Asignatura:** Diseño y Pruebas (Grado en Ingeniería del Software, Universidad de Sevilla) <!-- p.ej., 2025/2026 -->  
**Curso académico:** 2025/2026 <!-- p.ej., 2025/2026 -->  
**Grupo/Equipo:** L8-04 <!-- p.ej., 2025/2026 -->  
**Nombre del proyecto:** Upstream <!-- p. ej. Petris -->  
**Repositorio:** https://github.com/gii-is-DP1/dp1-2025-2026-l8-4 <!-- p.ej., 2025/2026 -->  
**Integrantes (máx. 6):** <!-- Nombre Apellidos (US-Id / correo @us.es) --> 
- Mario Domínguez López (Mardomlop11/mardomlop11@alum.us.es)
- George Emanuel Cristodorescu Dumitru (FYF4067/geocridum@alum.us.es)
- Emilio Metro Álvarez (emimetalv/emimetalv@alum.us.es)
- Carlos Ruiz-Mateos Valdivieso (BPS2302/carruival@alum.us.es)
- Daniel Salado Hidalgo (BMG7513/dansalhid@alum.us.es)
- Carlos Vázquez Palomero (RTQ5852/carvazpal@alum.us.es)

## 1. Introducción

Este documento describe el uso que se ha echo de la IA en el proyecto. El objetivo es ser transparentes sobre el uso de IA realizado. Como recordatorio, al alumnado incluimos un resumen de lo indicado en el Syllabus de la asignatura:

### Declaración de Política y Compromiso

> **Principios guía generales (resumen):**  
> - **Dimensión Cognitiva:** El trabajo con IA **no** debe reducir su capacidad de pensar con claridad; úsela para **facilitar**—no obstaculizar—el aprendizaje.  
> - **Dimensión Ética :** La utilización de IA debe ser **transparente** y **alineada** con la integridad académica.

**Normas específicas de la asignatura:**
- ✅ **IA para código:** Se permite usar tecnología generativa para **completar o generar ejemplos de código** en las tareas, pero **debe citarse explícitamente** la procedencia del mismo. Así mismo el alumno debe **entender** y poder **modificar bajo demanda** cualquier código entregado, siendo el responsable de cualquier comportamiento del código que ha conmitado, ante el profesor y sus compañeros. Recuerde: **Usted es responsable** de dicho código.
- ❌ **IA para narrativa:** Salvo indicación en contrario, **no** se permite usar IA generativa para **redactar narrativa** de las entregas. Se puede usar como **recurso** durante el proceso, **no** para **responder por usted** a los ejercicios.

**Marco ético US:** Consulte y cumpla lo indicado en **Guías de Ética e IA** de la US: https://guiasbus.us.es/ia/etica

**Rellenar este documento es Obligatorio:** La **documentación del uso de IA** es un **entregable** del proyecto.

## Resumen por Sprint (1–4)
### Sprint 1 — Resumen de uso de IA

Usos registrados: 1

Ámbitos principales: Mockups de historias de usuario

Valor aportado: Fácil y rápida creación de representaciones visuales de interfaz a partir de las historias de usuario, que permiten al equipo visualizar y tener una impresión inicial del aspecto que una versión definitiva podría tener en el futuro.

Riesgos relevantes y mitigaciones: Las imágenes generadas pueden no reflejar de manera completamente precisa el funcionamiento del sistema, al ser generadas únicamente a partir de "prompts" sencillos. Es importante aclarar que los mockups generados son, por tanto, referenciales y no deben interpretarse como diseños finales.

Lecciones aprendidas: El uso de inteligencia artificial facilitó la rápida visualización de ideas de diseño, obteniendo referencias que pueden ser útiles en el futuro para diseños finales.

Checklist de cumplimiento de uso ético de la IA del sprint X:

- [x] Toda interacción significativa está en el Registro Detallado con enlace a conversación.

- [x] No se usó IA para narrativa (o hay autorización documentada).

- [x] Toda pieza aceptada fue comprendida y verificada por humanos (tests/revisión).

- [x] Citas/Atribuciones incluidas cuando corresponde.

- [x] Se usó la IA sin dar datos personales/sensibles que puedieran quedar expuestos a herramientas externas.

Repita esta subsección para Sprints 2, 3 y 4.

## Registro detallado de uso de AI por Sprint

**Use una fila por “uso realmente significativo”** (idea sugerida por la IA, trozo de código importante modificado, depuración de error que no eras capaz de resolver por tu cuenta, generación de pruebas para el código de producción, etc.). No incluya filas para detalles nímios como el autocompletado de variables o signaturas de métodos, o la generación de código simple (recorridos y procesamiento de estructuras de datos, formateo  y/o creación de estilos CSS, etc.).

### Sprint 1 registro detallado de uso de IA por sprint

| # | Fecha y hora | Sprint | Integrante(s) | **Herramienta & versión** | **Acceso** | **Enlace a conversación / Prompt** | **Finalidad** | **Artefactos afectados** | **Verificación humana** | **Riesgos & mitigaciones** | **Resultado** |
|---:|--------------|:-----:|---------------|----------------------------|------------|------------------------------------|---------------|---------------------------|--------------------------|-----------------------------|---------------|
| 1.1 | 04/10/2025 14:20 | 1 | Carlos Ruiz-Mateos Valdivieso, George Emanuel Cristodorescu Dumitru,  | Banani (herramienta IA web, 2025) --> | Acceso Web | Un prompt por historia de usuario, incluyendo exactamente las historias de usuario y sus escenarios. En algunos casos, se ha aclarado también algún dato que debe salir por pantalla (ej. Upstream en lugar de "Chess" (predeterminado)). | Generación de mockups visuales para historias de usuario  | Documentación de análisis de requisitos del sistema (D1): imágenes que muestran de manera visual una interfaz para cada historia de usuario. En total, se ha utilizado para la creación de 16 imagenes correspondiente a los mockups (Un mockup por historia de usuario) | Análisis del resultado y evaluar si se ajusta a la idea que tiene el grupo sobre la interfaz gráfica | Imagenes pueden no ajustarse a la perfección al funcionamiento del sistema y proyecto. Mitigación: aclarar que se trata de una referencia y no un diseño final | Aceptado |
| 1.2 | 04/10/2025 19:33 | 1 | Carlos Ruiz-Mateos Valdivieso | Copilot | VSC | En el prompt se preguntó para hacer un controlador para eliminar un usuario y posteriormente implementar dicha funcionalidad en el frontend para que se lleve a cabo desde la pantalla | agregar funcionalidad nueva al proyecto | hemos leído y entendido el código generado por la IA | Ninguno | Código bien implementado y nueva funcionalidad alcanzada


### Sprint 2

| # | Fecha y hora | Sprint | Integrante(s) | **Herramienta & versión** | **Acceso** | **Enlace a conversación / Prompt** | **Finalidad** | **Artefactos afectados** | **Verificación humana** | **Riesgos & modificaciones** | **Resultado** |
|---:|--------------|:-----:|---------------|----------------------------|------------|------------------------------------|---------------|---------------------------|--------------------------|-----------------------------|---------------|
| 2.1 | <!-- 04/09/2025 18:40 --> | 2 | <!-- Nombre --> | <!-- p.ej., ChatGPT (GPT-5, OpenAI, 2025) --> | <!-- web/plugin/integración --> | <!-- URL al chat o prompt resumido --> | <!-- idea / código / depuración / pruebas / documentación técnica* --> | <!-- ficheros, issue, PR, commit --> | <!-- pruebas, revisión por pares, reasoning propio --> | <!-- plagio, licencias, datos personales; mitigación --> | <!-- aceptado / rechazado / aceptado con cambios parciales --> |

### Sprint 3

| # | Fecha y hora | Sprint | Integrante(s) | **Herramienta & versión** | **Acceso** | **Enlace a conversación / Prompt** | **Finalidad** | **Artefactos afectados** | **Verificación humana** | **Riesgos & mitigaciones** | **Resultado** |
|---:|--------------|:-----:|---------------|----------------------------|------------|------------------------------------|---------------|---------------------------|--------------------------|-----------------------------|---------------|
| 3.1 | <!-- 04/09/2025 18:40 --> | 3 | <!-- Nombre --> | <!-- p.ej., ChatGPT (GPT-5, OpenAI, 2025) --> | <!-- web/plugin/integración --> | <!-- URL al chat o prompt resumido --> | <!-- idea / código / depuración / pruebas / documentación técnica* --> | <!-- ficheros, issue, PR, commit --> | <!-- pruebas, revisión por pares, reasoning propio --> | <!-- plagio, licencias, datos personales; mitigación --> | <!-- aceptado / rechazado / aceptado con cambios parciales --> |

### Sprint 4

| # | Fecha y hora | Sprint | Integrante(s) | **Herramienta & versión** | **Acceso** | **Enlace a conversación / Prompt** | **Finalidad** | **Artefactos afectados** | **Verificación humana** | **Riesgos & mitigaciones** | **Resultado** |
|---:|--------------|:-----:|---------------|----------------------------|------------|------------------------------------|---------------|---------------------------|--------------------------|-----------------------------|---------------|
| 4.1 | <!-- 04/09/2025 18:40 --> | 4 | <!-- Nombre --> | <!-- p.ej., ChatGPT (GPT-5, OpenAI, 2025) --> | <!-- web/plugin/integración --> | <!-- URL al chat o prompt resumido --> | <!-- idea / código / depuración / pruebas / documentación técnica* --> | <!-- ficheros, issue, PR, commit --> | <!-- pruebas, revisión por pares, reasoning propio --> | <!-- plagio, licencias, datos personales; mitigación --> | <!-- aceptado / rechazado / aceptado con cambios parciales --> |

## Conclusiones finales sobre el uso de la IA en el proyecto
Aqui debéis reflexionar sobre el papel que ha tenido la IA en la realización de vuestro proyecto y las maneras que consideráis que son más adecuadas para su uso en este contexto. Si tenéis alguna curiosidad o caso que sea reseñable y pueda ser útil que los profesor conozcamos de cara a orientar a otros compañeros a este respecto podéis incluirlas aquí también.

## Anexo A) Inventario de Herramientas de IA
|Herramienta|Versión/Modelo|Proveedor|Acceso (web/plugin/API)| Licencia/Plan | Observaciones|
|-----------|--------------|---------|-----------------------|---------------|--------------|
| Banani (herramienta IA web, ) | 2025 | Banani | Web | Gratuita | Usada para generar mockups rápidos a partir de descripciones de usuario. No requiere conocimientos técnicos previos. |

## Anexo B) Glosario de Finalidades

Idea/Exploración · Generación de Código funcional · Depuración / Diagnóstico · Generación de pruebas (unitarias/integración/e2e) · Diseño técnico · Documentación técnica (no narrativa) ·  Refactorización. · Creación de diseños referenciales de interfaces de usuario a partir de historias de usuario.

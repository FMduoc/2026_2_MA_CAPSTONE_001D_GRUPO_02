# CAPSTONE-001D-G02-2026
Repositorio para el proceso de Capstone 2026, sección 001D, Grupo 02.

## Integrantes:
- Álvaro Araya
- Esteban Toro
- Felipe Andrés Madariaga Navarro

# SGCP

## Fichas semanales:

Las fichas semanales se encuentran en Fase 2/Evidencias de proyecto/Fichas iteracion

## Sobre el proyecto

El proyecto busca agilizar el proceso de realizar solicitudes dentro de una institución, reemplazando los procesos actuales que retrasan innecesariamente las diversas complicaciones que uno puede encontrar dentro de una sede.

## Instalación - Ambiente local

Se incluye dentro de fase 2, evidencias de sistema/aplicación, los cuatro componentes principales de la solución. Para ejecutar la aplicación, es necesario ejecutar `npm install` para instalar las dependencias requeridas de los tres componentes necesarios: SGCP (la aplicación móvil), backend-express (backend de la aplicación), admin-dashboard (panel de administración).

Se debe configurar la base de datos PostgreSQL, para ello, se debe crear un servidor y una base de datos vacía. El script para crear las tablas se encuentra en Fase_2/Evidencias-proyecto/Evidencia-sistema-aplicación/base de datos/sgcp_database_schema.sql

Siguiendo la configuración de la base de datos, se debe crear un usuario de administración, el cual tiene privilegios y acceso exclusivo al panel de administración. Para la creación de este usuario, seguir las instrucciones encontradas en Fase_2/Evidencias-proyecto/Evidencia-sistema-aplicación/base de datos/sgcp_creacion_administrador.sql

Adicionalmente, las carpetas backend-express y admin-dashboard deben tener un archivo .env cada uno respectivamente. Para esto, se incluye un archivo .env.ejemplo como guía.

La aplicación móvil se inicia con `ionic serve`, mientras que backend-express y admin-dashboard se inician con `npm run dev`.

## Instalación - Aplicación en producción

Actualmente, la apk android se encuentra disponible en Fase_2/Evidencias-proyecto/Evidencia-sistema-aplicacion/app-debug.apk

Una versión para IOS todavía no se encuentra disponible, debido a restricciones de tiempo. Cabe notar que el uso de Ionic y Angular permite generar un ejecutable para IOS sin problemas.

Adicionalmente, el panel de administración solo se encuentra disponible a través de un ambiente local. Un deploy en un servidor en producción es una posible mejora futura.

## Demo de caso de uso

Se incluye un enlace a un vídeo en google Drive que demuestra la funcionalidad actual. 19 de Octubre, 2026.

https://drive.google.com/file/d/1O-CQP1A2WCy0wPxg7vtshZgMT5Dc3oLU/view?usp=sharing

## Diseño UI/UX

Los prototipos de UI/UX fueron diseñados en Figma.

[Prototipo Figma de App solicitante/receptor](https://www.figma.com/design/WnmO7u2jcL4aHFDELN9dXa/PetitionApp?node-id=0-1&t=amMV5CbhBSzdnkEm-1)

[Prototipo Figma del Admin Dashboard](https://www.figma.com/site/fvZfOMbsOuV17dTC8dETfL/Admin-Dashboard-SGCP?node-id=0-1&t=uZ8Cfr2aI1qnvTvD-1)

### Vistas/Ventanas

| Vista | Preview |
|---|---|
| Frontpage | [View](Fase%202/Evidencias%20de%20proyecto/Evidencia%20de%20documentación/Diseño%20de%20interfaz/UserSide/Front-Page.png) |
| Options | [View](Fase%202/Evidencias%20de%20proyecto/Evidencia%20de%20documentación/Diseño%20de%20interfaz/UserSide/Option-Selection.png) |
| Historial de peticiones | [View](Fase%202/Evidencias%20de%20proyecto/Evidencia%20de%20documentación/Diseño%20de%20interfaz/SupportSide/All-Petitions-Status-Page.png) |
| Admin Dashboard | [View](Fase%202/Evidencias%20de%20proyecto/Evidencia%20de%20documentación/Diseño%20de%20interfaz/AdminDashboard/Admin-Dashboard-SGCP.png) |
| Frontpage | [View](Fase%202/Evidencias%20de%20proyecto/Evidencia%20de%20documentación/Diseño%20de%20interfaz/UserSide/Front-Page.png) |
| Options | [View](Fase%202/Evidencias%20de%20proyecto/Evidencia%20de%20documentación/Diseño%20de%20interfaz/UserSide/Option-Selection.png) |
| Historial de peticiones | [View](Fase%202/Evidencias%20de%20proyecto/Evidencia%20de%20documentación/Diseño%20de%20interfaz/SupportSide/All-Petitions-Status-Page.png) |
| Admin Dashboard | [View](Fase%202/Evidencias%20de%20proyecto/Evidencia%20de%20documentación/Diseño%20de%20interfaz/AdminDashboard/Admin-Dashboard-SGCP.png) |

# AgroSmart Rural - Sistema de Gestion Agricola

AgroSmart Rural es una plataforma tecnica avanzada disenada para la gestion y el monitoreo de la produccion en fincas rurales. Permite un seguimiento preciso de la produccion de leche y la cosecha de maiz, proporcionando herramientas de analisis y visualizacion de datos en tiempo real.

## Caracteristicas Principales

* Tablero de Control (KPIs): Visualizacion de indicadores clave como total de leche, total de maiz, promedio diario y alertas de rendimiento.
* Analisis de Datos: Generacion de reportes inteligentes basados en umbrales de produccion configurables.
* Visualizacion Grafica: Graficos comparativos dinamicos implementados con Chart.js para observar tendencias temporales.
* Persistencia de Datos: Almacenamiento local mediante localStorage para asegurar la continuidad de la informacion sin necesidad de base de datos externa.
* Exportacion Profesional: Funcionalidad para descargar registros en formatos CSV y JSON para analisis avanzado en herramientas externas.
* Interfaz Adaptable: Diseno moderno con soporte para modo claro y modo oscuro, optimizado para dispositivos moviles y de escritorio.
* Panel de Diagnostico: Registro de actividad del sistema para monitoreo tecnico y depuracion.

## Tecnologias Utilizadas

* Lenguaje de Marcado: HTML5 semantico para una estructura accesible.
* Estilos: CSS3 con uso intensivo de variables personalizadas (CSS Variables), Grid Layout y Flexbox.
* Logica de Programacion: JavaScript ES6+ utilizando arquitectura orientada a objetos (Clases).
* Librerias Externas: Chart.js para la representacion grafica de datos.
* Fuentes: Google Fonts (Inter y Sora).

## Instalacion y Ejecucion

1. Descargar o clonar el repositorio en su maquina local.
2. Navegar a la carpeta raiz del proyecto.
3. Abrir el archivo index.html en cualquier navegador web moderno (Chrome, Firefox, Edge, Safari).
4. El sistema utiliza CDNs para las librerias externas, por lo que requiere conexion a internet para cargar los graficos inicialmente.

## Estructura del Proyecto

* index.html: Punto de entrada de la aplicacion y estructura del dashboard.
* css/styles.css: Definicion de estilos, temas (claro/oscuro) y animaciones.
* js/app.js: Orquestador principal de la aplicacion, gestion de eventos y logica de negocio.

## Autor

Juan Jose Villamil

## Licencia

Este proyecto se encuentra bajo la Licencia MIT.
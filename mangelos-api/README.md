# Mangel`OS - API & Frontend

Descripción del Proyecto 

Mangel`OS es una aplicación web de tienda virtual simple, desarrollada como parte de la Experiencia 2. Esta aplicación consta de un backend (API REST) construido con Spring Boot y un frontend construido con React. Permite la gestión de productos y usuarios, incluyendo funcionalidades CRUD completas y autenticación básica para administradores.

##Tecnologías Utilizadas 

Backend (mangelos-api):
Java 17
Spring Boot 3.x
Spring Data JPA (para interacción con la base de datos) 
Spring Web (para crear la API REST)
Spring Security (para encriptación de contraseñas y seguridad)
MySQL Driver (conector para la base de datos)
Lombok (para reducir código boilerplate)
Springdoc OpenAPI (Swagger UI) (para documentación de API) 
JUnit 5 & Mockito (para testing) 
Gradle (como gestor de dependencias y build)

Frontend (mangelos-frontend):
React 18.x 
Vite (como herramienta de build y servidor de desarrollo)
JavaScript (ES6+)
Axios (para llamadas a la API REST) 
React Router DOM (para manejo de rutas)
React Hook Form (para gestión y validación de formularios)
Tailwind CSS (para estilos - aunque usamos clases básicas)

Base de Datos:
MySQL 8.0

Control de Versiones:
Git / GitHub 

Configuración e Instalación 

Requisitos Previos
JDK 17 instalado y configurado (`JAVA_HOME`).
Node.js y npm instalados (versión LTS recomendada).
Servidor MySQL instalado y corriendo.
Un gestor de base de datos como MySQL Workbench o DBeaver (opcional pero recomendado).
Git instalado.

1. Base de Datos
Abre tu gestor de MySQL.
Crea una nueva base de datos llamada `mangelos_db`:
    sql
    CREATE DATABASE mangelos_db;
 
Importante: No necesitas crear las tablas manualmente. Spring Boot las creará o actualizará gracias a `spring.jpa.hibernate.ddl-auto=update`.

 2. Backend (mangelos-api)
 Clona el repositorio:
  
    git clone <URL_DEL_REPOSITORIO>
    cd <NOMBRE_DEL_REPOSITORIO>/mangelos-api
   
 Configura la conexión a la base de datos:
    Abre el archivo `src/main/resources/application.properties`.
    Ajusta `spring.datasource.username` y `spring.datasource.password` con tus credenciales de MySQL.
 Instala las dependencias y compila el proyecto (Gradle lo hará automáticamente al importar/refrescar en tu IDE, o puedes forzarlo):
   
 
    
    .\gradlew build  (En Windows)


3. Frontend (mangelos-frontend)
Navega a la carpeta del frontend:
    
    cd ../mangelos-frontend 
   
 Instala las dependencias de Node.js:
    
    npm install
    
Ejecución de la Aplicación 

 1. Ejecutar el Backend
Puedes ejecutar la aplicación Spring Boot desde tu IDE (como VS Code o IntelliJ IDEA) buscando la clase principal `MangelosApiApplication.java` y ejecutándola.
Alternativamente, desde la terminal dentro de la carpeta `mangelos-api`:
   
   
    .\gradlew bootRun  (Windows)
  El backend estará corriendo en `http://localhost:8080`.
Al iniciar por primera vez (o si borraste las tablas), se ejecutarán las migraciones de Hibernate y el script `data.sql` para poblar la base de datos.

 2. Ejecutar el Frontend
 Abre una nueva terminal.
 Navega a la carpeta del frontend (`mangelos-frontend`).
Ejecuta el servidor de desarrollo de Vite:
    
    npm run dev
   
El frontend estará disponible en `http://localhost:5173`

Documentación de la API 

Una vez que el backend esté corriendo, la documentación interactiva de la API generada por Swagger UI está disponible en:
[http://localhost:8080/swagger-ui.html](http://localhost:8080/swagger-ui.html)

Testing

Los tests unitarios para la capa de servicio se encuentran en `mangelos-api/src/test/java/`

.\gradlew test # (Windows)



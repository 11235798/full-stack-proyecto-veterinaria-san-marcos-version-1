# 🐾 Veterinaria San Marcos — Sistema Fullstack de Microservicios

Sistema integral para la gestión clínica veterinaria, control de usuarios con roles y módulo comercial/facturación (categorías, productos y boletas), desarrollado bajo una arquitectura de **microservicios desacoplados** con persistencia independiente en PostgreSQL (*Database-per-Service*) y cliente web SPA en React.

> **Asignatura:** DSY1104 — Desarrollo Fullstack II (Evaluación 3)  
> **Institución:** Duoc UC — Sede Padre Alonso de Ovalle  
> **Autor:** Alexis Manuel Salgado Riquelme

---

## 🏗️ Arquitectura del Sistema

| Componente | Carpeta | Stack Tecnológico | Base de Datos | Puerto Local |
| :--- | :--- | :--- | :--- | :---: |
| **Frontend Web** | `/frontend` *(o raíz web)* | React + Vite + React-Bootstrap + Axios | N/A | `5173` |
| **ms-usuarios** | `/backend` | Java 21+ / Spring Boot 4.2.0 / Spring Security / JWT / BCrypt | PostgreSQL 16 (`vet_usuarios_db`) | `8081` |
| **ms-clinica** | `/ms-clinica/ms-clinica` | Java 21+ / Spring Boot 4.2.0 / Spring Data JPA / OpenAPI | PostgreSQL 16 (`vet_clinica_db`) | `8082` |
| **Base de Datos** | `docker-compose.yml` | PostgreSQL 16 | 2 bases independientes | `5432` |

### Modelo de Datos (8 Tablas)
* **`vet_usuarios_db` (`ms-usuarios`):**
  * `usuarios` (credenciales encriptadas con BCrypt, rol y estado activo).
* **`vet_clinica_db` (`ms-clinica`):**
  * **Módulo Clínico:** `mascotas`, `citas`, `fichas_clinicas`.
  * **Módulo Comercial y Facturación:** `categoria` (`UNIQUE` en `nombre`), `producto` (FK `categoria_id`), `boleta` (referencia lógica `usuario_id`), `detalle_boleta` (FK `boleta_id`, FK `producto_id`).

---

## 📋 Requisitos Previos

* **Java JDK 21** o superior.
* **Docker Desktop** (o PostgreSQL 16 instalado localmente en el puerto `5432`).
* **Node.js 18+** y `npm` (para ejecutar el frontend en React).
* **Git** para control de versiones.

---

## 🚀 Instalación y Ejecución Local (Windows / PowerShell)

### 1. Clonar el repositorio
```powershell
git clone <URL-DE-TU-REPOSITORIO>
cd veterinaria-san-marcos
```

### 2. Levantar las bases de datos PostgreSQL
Con Docker Desktop iniciado, ejecuta desde la raíz del proyecto:
```powershell
docker compose up -d
```
*(Si usas PostgreSQL instalado localmente, asegúrate de que el servicio esté activo en el puerto `5432` y existan las bases `vet_usuarios_db` y `vet_clinica_db`.)*

### 3. Iniciar `ms-usuarios` (Terminal 1 — Puerto `8081`)
```powershell
cd backend
.\mvnw.cmd spring-boot:run
```

### 4. Iniciar `ms-clinica` (Terminal 2 — Puerto `8082`)
Abre una segunda terminal y ejecuta:
```powershell
cd ms-clinica\ms-clinica
.\mvnw.cmd spring-boot:run
```

### 5. Iniciar el Frontend en React (Terminal 3 — Puerto `5173`)
Abre una tercera terminal en la carpeta del frontend y ejecuta:
```powershell
npm install
npm run dev
```
La aplicación web quedará disponible en: `http://localhost:5173`

---

## 🔐 Seguridad y Roles (JWT)

La autenticación es *stateless* mediante tokens **JWT** emitidos por `ms-usuarios` y validados en ambos microservicios a través de la cabecera `Authorization: Bearer <token>`.

| Rol | Permisos Principales |
| :--- | :--- |
| **`ADMINISTRADOR`** | Acceso total: gestión de usuarios, roles/estados, módulo clínico, catálogo (categorías/productos) y emisión/anulación de boletas. |
| **`RECEPCIONISTA`** | Confirmación y gestión de citas, registro de fichas clínicas, consulta de catálogo y emisión/anulación de boletas. |
| **`DUENO_MASCOTA`** | Autoregistro, administración de sus mascotas, solicitud de citas, consulta de historial clínico y visualización de sus boletas. |

---

## 📖 Documentación Interactiva (Swagger UI) y Endpoints `/api/v1/`

Con ambos microservicios activos, accede a las interfaces de OpenAPI:

* **ms-usuarios:** `http://localhost:8081/swagger-ui.html`
* **ms-clinica:** `http://localhost:8082/swagger-ui.html`

### Resumen de Endpoints Principales

#### `ms-usuarios` (`:8081`)
* `POST /api/v1/auth/register` — Registro de usuario.
* `POST /api/v1/auth/login` — Inicio de sesión y generación de token JWT.
* `GET /api/v1/usuarios` — Listado de usuarios (`ADMINISTRADOR`).
* `PUT /api/v1/usuarios/{id}/rol` — Cambio de rol (`ADMINISTRADOR`).
* `PUT /api/v1/usuarios/{id}/estado` — Activar/desactivar cuenta (`ADMINISTRADOR`).

#### `ms-clinica` (`:8082`)
* **Clínica:** `/api/v1/mascotas`, `/api/v1/citas`, `/api/v1/fichas`
* **Categorías:** `GET/POST/PUT/DELETE /api/v1/categorias`
* **Productos:** `GET/POST/PUT/DELETE /api/v1/productos`, `GET /api/v1/productos/categoria/{categoriaId}`
* **Boletas:** `GET/POST /api/v1/boletas`, `GET /api/v1/boletas/usuario/{usuarioId}`, `PUT /api/v1/boletas/{id}/anular`

> **Tip para probar en Swagger (`8082`):** Inicia sesión en `POST /api/v1/auth/login` (`8081`), copia el valor de `"token"` y pégalo en el botón **Authorize** de `http://localhost:8082/swagger-ui.html`.

---

## 🧪 Ejecución de Pruebas Automatizadas (JUnit 5 + Mockito)

Con PostgreSQL activo, puedes ejecutar las suites de pruebas unitarias y de contexto de cada microservicio:

**Pruebas de `ms-usuarios` (`AuthServiceTest` y `BackendApplicationTests`):**
```powershell
cd backend
.\mvnw.cmd test
```

**Pruebas de `ms-clinica` (`CitaControllerTest` y `MsClinicaApplicationTests`):**
```powershell
cd ms-clinica\ms-clinica
.\mvnw.cmd test
```

---

## 📄 Documentación Complementaria
En el repositorio/entrega se incluyen los documentos formales del proyecto:
* `Documento_APIs_Integracion_Veterinaria_San_Marcos-v2.docx` (Arquitectura, modelo relacional de 8 tablas, contratos REST `/api/v1/` y evidencia de pruebas).
* `Manual_de_Usuario_Veterinaria_San_Marcos.docx` (Guía paso a paso por perfil de usuario).
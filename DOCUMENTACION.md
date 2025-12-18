# 📚 Documentación Completa - Empresarios en Acción

> **Última actualización:** 16 de Diciembre 2025  
> **Versión:** 2.0

---

## 🌐 Información General del Proyecto

| Campo | Valor |
|-------|-------|
| **Nombre del Proyecto** | Empresarios en Acción |
| **URL del Sitio** | https://albormockups.com |
| **URL de la API** | https://albormockups.com/api |
| **Hosting** | Hostinger |
| **Base de Datos** | MySQL (phpMyAdmin) |
| **Nombre de la BD** | u979547041_enaccion |
| **Framework Frontend** | React + Vite |
| **Framework CSS** | TailwindCSS |
| **Backend** | PHP (API REST) |

---

## 🔐 Credenciales de Acceso

### Hostinger / cPanel
| Campo | Valor |
|-------|-------|
| **Panel** | hpanel.hostinger.com |
| **Usuario** | *(tu usuario de Hostinger)* |

### Base de Datos MySQL
| Campo | Valor |
|-------|-------|
| **Host** | localhost |
| **Base de Datos** | u979547041_enaccion |
| **Usuario** | u979547041_enaccion |
| **Contraseña** | *(configurada en api/config/database.php)* |
| **phpMyAdmin** | https://auth-db523.hstgr.io |

### Usuarios del Sistema

#### Administrador
| Campo | Valor |
|-------|-------|
| **Email** | manuelbg3244@gmail.com |
| **Contraseña** | admin123 |
| **Rol** | admin |
| **ID** | 1 |

#### Miembro de Prueba
| Campo | Valor |
|-------|-------|
| **Email** | miembro@test.com |
| **Contraseña** | member123 |
| **Rol** | member |

---

## 📁 Estructura del Proyecto

```
empresarios-en-accion/
├── api/                          # Backend PHP
│   ├── config/
│   │   └── database.php          # Configuración de BD
│   ├── controllers/
│   │   ├── AuthController.php
│   │   ├── AdminController.php
│   │   ├── MemberController.php
│   │   ├── PostController.php
│   │   ├── ProfileController.php
│   │   ├── ReferralController.php
│   │   ├── ConnectionController.php
│   │   ├── NotificationController.php
│   │   ├── ToolboxProviderController.php
│   │   ├── UploadController.php
│   │   └── ...
│   ├── sql/
│   │   ├── schema.sql            # Schema original
│   │   └── schema_member_system.sql  # Tablas nuevas
│   ├── index.php                 # Router principal
│   └── setup_folders.php         # Crear estructura de carpetas
├── src/                          # Frontend React
│   ├── components/
│   │   ├── admin/
│   │   │   └── AdminLayout.jsx
│   │   ├── member/
│   │   │   └── MemberLayout.jsx
│   │   └── ui/
│   ├── pages/
│   │   ├── admin/                # Páginas de admin
│   │   ├── member/               # Páginas de miembro
│   │   └── profile/              # Páginas legacy
│   ├── services/
│   │   └── api.js                # Servicios de API
│   ├── context/
│   │   └── AuthContext.jsx
│   └── App.jsx                   # Router principal
├── dist/                         # Build de producción
├── public/
└── package.json
```

---

## 🗄️ Base de Datos - Estructura Completa

### Resumen de Tablas (20 tablas)

| # | Tabla | Registros | Tamaño | Descripción |
|---|-------|-----------|--------|-------------|
| 1 | `academy_courses` | 4 | 16 KB | Cursos de la academia |
| 2 | `admin_permissions` | 0 | 32 KB | Permisos de administrador |
| 3 | `commissions` | 0 | 48 KB | Comisiones de referidos |
| 4 | `connections` | 0 | - | **NUEVA** - Conexiones entre usuarios |
| 5 | `comment_likes` | 0 | - | **NUEVA** - Likes en comentarios |
| 6 | `crm_contacts` | 0 | 32 KB | Contactos CRM |
| 7 | `events` | 0 | 48 KB | Eventos |
| 8 | `event_attendees` | 0 | 64 KB | Asistentes a eventos |
| 9 | `messages` | 0 | 48 KB | Mensajes internos |
| 10 | `news` | 0 | 48 KB | Noticias/Anuncios |
| 11 | `notifications` | 0 | - | **NUEVA** - Notificaciones |
| 12 | `payments` | 0 | 48 KB | Pagos |
| 13 | `points_transactions` | 0 | - | **NUEVA** - Historial de puntos |
| 14 | `posts` | 0 | 64 KB | Publicaciones del feed |
| 15 | `post_comments` | 0 | 64 KB | Comentarios en posts |
| 16 | `post_likes` | 0 | 32 KB | Likes en posts |
| 17 | `post_media` | 0 | 32 KB | Media de posts |
| 18 | `post_shares` | 0 | 48 KB | Compartidos de posts |
| 19 | `referrals` | 0 | - | **NUEVA** - Sistema de referidos |
| 20 | `toolbox_providers` | 0 | - | **NUEVA** - Proveedores verificados |
| 21 | `toolbox_requests` | 0 | 16 KB | Solicitudes de toolbox (legacy) |
| 22 | `toolbox_service_requests` | 0 | - | **NUEVA** - Solicitudes de servicio |
| 23 | `toolbox_services` | 6 | 48 KB | Servicios del toolbox |
| 24 | `user_badges` | 0 | - | **NUEVA** - Insignias de usuarios |
| 25 | `users` | 1 | 48 KB | Usuarios del sistema |
| 26 | `user_achievements` | 0 | 32 KB | Logros de usuarios |
| 27 | `user_courses` | 0 | 48 KB | Cursos de usuarios |
| 28 | `user_skills` | 0 | 16 KB | Habilidades de usuarios |

---

## 📊 Estructura Detallada de Tablas

### 1. `users` - Usuarios del Sistema
```sql
| Campo                    | Tipo                                      | Null | Default              |
|--------------------------|-------------------------------------------|------|----------------------|
| id                       | int(11)                                   | No   | AUTO_INCREMENT       |
| email                    | varchar(255)                              | No   | -                    |
| password                 | varchar(255)                              | No   | -                    |
| role                     | enum('admin','member')                    | No   | member               |
| name                     | varchar(255)                              | Yes  | NULL                 |
| company                  | varchar(255)                              | Yes  | NULL                 |
| avatar                   | varchar(500)                              | Yes  | NULL                 |
| cover_photo              | varchar(500)                              | Yes  | NULL                 | *NUEVO*
| initials                 | varchar(5)                                | Yes  | NULL                 |
| title                    | varchar(255)                              | Yes  | NULL                 |
| headline                 | varchar(255)                              | Yes  | NULL                 | *NUEVO*
| bio                      | text                                      | Yes  | NULL                 |
| location                 | varchar(255)                              | Yes  | NULL                 |
| phone                    | varchar(50)                               | Yes  | NULL                 |
| website                  | varchar(255)                              | Yes  | NULL                 |
| linkedin                 | varchar(255)                              | Yes  | NULL                 |
| facebook                 | varchar(255)                              | Yes  | NULL                 |
| instagram                | varchar(255)                              | Yes  | NULL                 |
| industry                 | varchar(100)                              | Yes  | NULL                 |
| member_since             | year(4)                                   | Yes  | NULL                 |
| connections              | int(11)                                   | Yes  | 0                    |
| referral_code            | varchar(50)                               | Yes  | NULL                 |
| referred_by              | int(11)                                   | Yes  | NULL                 |
| plan                     | enum('basico','premium','elite')          | Yes  | basico               |
| status                   | enum('active','pending','inactive','suspended') | Yes | pending          |
| points                   | int(11)                                   | Yes  | 0                    |
| auth_token               | varchar(255)                              | Yes  | NULL                 |
| is_toolbox_provider      | tinyint(1)                                | Yes  | 0                    | *NUEVO*
| toolbox_verified_at      | timestamp                                 | Yes  | NULL                 | *NUEVO*
| toolbox_service_category | varchar(100)                              | Yes  | NULL                 | *NUEVO*
| total_referrals          | int(11)                                   | Yes  | 0                    | *NUEVO*
| total_points_earned      | int(11)                                   | Yes  | 0                    | *NUEVO*
| created_at               | timestamp                                 | Yes  | current_timestamp()  |
| updated_at               | timestamp                                 | Yes  | current_timestamp()  |
```

### 2. `posts` - Publicaciones del Feed
```sql
| Campo          | Tipo                                    | Null | Default             |
|----------------|-----------------------------------------|------|---------------------|
| id             | int(11)                                 | No   | AUTO_INCREMENT      |
| user_id        | int(11)                                 | No   | -                   |
| content        | text                                    | Yes  | NULL                |
| visibility     | enum('public','members','connections')  | Yes  | public              |
| likes_count    | int(11)                                 | Yes  | 0                   |
| comments_count | int(11)                                 | Yes  | 0                   |
| shares_count   | int(11)                                 | Yes  | 0                   |
| status         | enum('active','hidden','deleted')       | Yes  | active              |
| created_at     | timestamp                               | Yes  | current_timestamp() |
| updated_at     | timestamp                               | Yes  | current_timestamp() |
```
**Índices:** `idx_posts_user`, `idx_posts_created`

### 3. `post_comments` - Comentarios
```sql
| Campo       | Tipo                              | Null | Default             |
|-------------|-----------------------------------|------|---------------------|
| id          | int(11)                           | No   | AUTO_INCREMENT      |
| post_id     | int(11)                           | No   | -                   |
| user_id     | int(11)                           | No   | -                   |
| parent_id   | int(11)                           | Yes  | NULL                |
| content     | text                              | No   | -                   |
| likes_count | int(11)                           | Yes  | 0                   |
| status      | enum('active','hidden','deleted') | Yes  | active              |
| created_at  | timestamp                         | Yes  | current_timestamp() |
| updated_at  | timestamp                         | Yes  | current_timestamp() |
```
**Índices:** `idx_post_comments_post`

### 4. `post_likes` - Likes en Posts
```sql
| Campo      | Tipo      | Null | Default             |
|------------|-----------|------|---------------------|
| id         | int(11)   | No   | AUTO_INCREMENT      |
| post_id    | int(11)   | No   | -                   |
| user_id    | int(11)   | No   | -                   |
| created_at | timestamp | Yes  | current_timestamp() |
```
**Índices:** `unique_like (post_id, user_id)`, `idx_post_likes_post`

### 5. `post_media` - Media de Posts
```sql
| Campo      | Tipo                              | Null | Default             |
|------------|-----------------------------------|------|---------------------|
| id         | int(11)                           | No   | AUTO_INCREMENT      |
| post_id    | int(11)                           | No   | -                   |
| type       | enum('image','video','document')  | No   | -                   |
| url        | varchar(500)                      | No   | -                   |
| thumbnail  | varchar(500)                      | Yes  | NULL                |
| file_name  | varchar(255)                      | Yes  | NULL                |
| file_size  | int(11)                           | Yes  | NULL                |
| sort_order | int(11)                           | Yes  | 0                   |
| created_at | timestamp                         | Yes  | current_timestamp() |
```

### 6. `connections` - Conexiones entre Usuarios (NUEVA)
```sql
| Campo             | Tipo                                         | Null | Default             |
|-------------------|----------------------------------------------|------|---------------------|
| id                | int(11)                                      | No   | AUTO_INCREMENT      |
| user_id           | int(11)                                      | No   | -                   |
| connected_user_id | int(11)                                      | No   | -                   |
| status            | enum('pending','accepted','rejected','blocked') | Yes | pending            |
| created_at        | timestamp                                    | Yes  | current_timestamp() |
| updated_at        | timestamp                                    | Yes  | current_timestamp() |
```
**Índices:** `unique_connection (user_id, connected_user_id)`

### 7. `referrals` - Sistema de Referidos (NUEVA)
```sql
| Campo            | Tipo                                        | Null | Default             |
|------------------|---------------------------------------------|------|---------------------|
| id               | int(11)                                     | No   | AUTO_INCREMENT      |
| referrer_id      | int(11)                                     | No   | -                   |
| referred_email   | varchar(255)                                | No   | -                   |
| referred_name    | varchar(255)                                | Yes  | NULL                |
| referred_user_id | int(11)                                     | Yes  | NULL                |
| referral_type    | enum('internal','external')                 | Yes  | external            |
| message          | text                                        | Yes  | NULL                |
| status           | enum('pending','registered','active','expired') | Yes | pending           |
| points_awarded   | int(11)                                     | Yes  | 0                   |
| created_at       | timestamp                                   | Yes  | current_timestamp() |
| converted_at     | timestamp                                   | Yes  | NULL                |
```
**Índices:** `idx_referrals_referrer`

### 8. `points_transactions` - Historial de Puntos (NUEVA)
```sql
| Campo          | Tipo                                              | Null | Default             |
|----------------|---------------------------------------------------|------|---------------------|
| id             | int(11)                                           | No   | AUTO_INCREMENT      |
| user_id        | int(11)                                           | No   | -                   |
| amount         | int(11)                                           | No   | -                   |
| type           | enum('earned','spent','expired','bonus','adjustment') | No | -                 |
| source         | enum('referral','event','post','toolbox','bonus','admin') | No | -              |
| reference_id   | int(11)                                           | Yes  | NULL                |
| reference_type | varchar(50)                                       | Yes  | NULL                |
| description    | varchar(255)                                      | Yes  | NULL                |
| balance_after  | int(11)                                           | No   | -                   |
| created_at     | timestamp                                         | Yes  | current_timestamp() |
```
**Índices:** `idx_points_user`

### 9. `toolbox_providers` - Proveedores Verificados (NUEVA)
```sql
| Campo               | Tipo                                         | Null | Default             |
|---------------------|----------------------------------------------|------|---------------------|
| id                  | int(11)                                      | No   | AUTO_INCREMENT      |
| user_id             | int(11)                                      | No   | UNIQUE              |
| service_category    | varchar(100)                                 | No   | -                   |
| service_description | text                                         | Yes  | NULL                |
| discount_percentage | int(11)                                      | Yes  | 10                  |
| rating              | decimal(3,2)                                 | Yes  | 0.00                |
| total_services      | int(11)                                      | Yes  | 0                   |
| verified_by         | int(11)                                      | Yes  | NULL                |
| status              | enum('pending','active','suspended','inactive') | Yes | pending            |
| created_at          | timestamp                                    | Yes  | current_timestamp() |
| verified_at         | timestamp                                    | Yes  | NULL                |
```

### 10. `toolbox_service_requests` - Solicitudes de Servicio (NUEVA)
```sql
| Campo            | Tipo                                                              | Null | Default             |
|------------------|-------------------------------------------------------------------|------|---------------------|
| id               | int(11)                                                           | No   | AUTO_INCREMENT      |
| client_id        | int(11)                                                           | No   | -                   |
| provider_id      | int(11)                                                           | No   | -                   |
| service_category | varchar(100)                                                      | No   | -                   |
| description      | text                                                              | Yes  | NULL                |
| points_used      | int(11)                                                           | Yes  | 0                   |
| cash_amount      | decimal(10,2)                                                     | Yes  | 0.00                |
| status           | enum('pending','accepted','in_progress','completed','cancelled','disputed') | Yes | pending      |
| rating           | int(11)                                                           | Yes  | NULL                |
| review           | text                                                              | Yes  | NULL                |
| created_at       | timestamp                                                         | Yes  | current_timestamp() |
| completed_at     | timestamp                                                         | Yes  | NULL                |
```

### 11. `user_badges` - Insignias de Usuarios (NUEVA)
```sql
| Campo       | Tipo         | Null | Default             |
|-------------|--------------|------|---------------------|
| id          | int(11)      | No   | AUTO_INCREMENT      |
| user_id     | int(11)      | No   | -                   |
| badge_type  | varchar(50)  | No   | -                   |
| badge_name  | varchar(100) | No   | -                   |
| description | varchar(255) | Yes  | NULL                |
| icon        | varchar(100) | Yes  | NULL                |
| earned_at   | timestamp    | Yes  | current_timestamp() |
```
**Índices:** `unique_badge (user_id, badge_type)`

### 12. `notifications` - Notificaciones (NUEVA)
```sql
| Campo      | Tipo         | Null | Default             |
|------------|--------------|------|---------------------|
| id         | int(11)      | No   | AUTO_INCREMENT      |
| user_id    | int(11)      | No   | -                   |
| type       | varchar(50)  | No   | -                   |
| title      | varchar(255) | No   | -                   |
| message    | text         | Yes  | NULL                |
| link       | varchar(500) | Yes  | NULL                |
| is_read    | tinyint(1)   | Yes  | 0                   |
| created_at | timestamp    | Yes  | current_timestamp() |
```
**Índices:** `idx_notifications_user (user_id, is_read)`

### 13. `comment_likes` - Likes en Comentarios (NUEVA)
```sql
| Campo      | Tipo      | Null | Default             |
|------------|-----------|------|---------------------|
| id         | int(11)   | No   | AUTO_INCREMENT      |
| comment_id | int(11)   | No   | -                   |
| user_id    | int(11)   | No   | -                   |
| created_at | timestamp | Yes  | current_timestamp() |
```
**Índices:** `unique_comment_like (comment_id, user_id)`

### 14. `academy_courses` - Cursos de la Academia
```sql
| Campo           | Tipo                                      | Null | Default             |
|-----------------|-------------------------------------------|------|---------------------|
| id              | int(11)                                   | No   | AUTO_INCREMENT      |
| title           | varchar(255)                              | No   | -                   |
| description     | text                                      | Yes  | NULL                |
| instructor      | varchar(255)                              | Yes  | NULL                |
| duration        | varchar(50)                               | Yes  | NULL                |
| level           | enum('beginner','intermediate','advanced')| Yes  | beginner            |
| category        | varchar(100)                              | Yes  | NULL                |
| thumbnail       | varchar(500)                              | Yes  | NULL                |
| video_url       | varchar(500)                              | Yes  | NULL                |
| status          | enum('active','inactive')                 | Yes  | active              |
| created_at      | timestamp                                 | Yes  | current_timestamp() |
```

### 15. `events` - Eventos
```sql
| Campo             | Tipo                                              | Null | Default             |
|-------------------|---------------------------------------------------|------|---------------------|
| id                | int(11)                                           | No   | AUTO_INCREMENT      |
| title             | varchar(255)                                      | No   | -                   |
| description       | text                                              | Yes  | NULL                |
| date              | date                                              | No   | -                   |
| time              | time                                              | Yes  | NULL                |
| location          | varchar(255)                                      | Yes  | NULL                |
| address           | text                                              | Yes  | NULL                |
| max_attendees     | int(11)                                           | Yes  | NULL                |
| current_attendees | int(11)                                           | Yes  | 0                   |
| image             | varchar(500)                                      | Yes  | NULL                |
| status            | enum('upcoming','ongoing','completed','cancelled')| Yes  | upcoming            |
| created_by        | int(11)                                           | Yes  | NULL                |
| created_at        | timestamp                                         | Yes  | current_timestamp() |
| updated_at        | timestamp                                         | Yes  | current_timestamp() |
```

### 16. `messages` - Mensajes Internos
```sql
| Campo       | Tipo         | Null | Default             |
|-------------|--------------|------|---------------------|
| id          | int(11)      | No   | AUTO_INCREMENT      |
| sender_id   | int(11)      | No   | -                   |
| receiver_id | int(11)      | No   | -                   |
| subject     | varchar(255) | Yes  | NULL                |
| content     | text         | No   | -                   |
| is_read     | tinyint(1)   | Yes  | 0                   |
| created_at  | timestamp    | Yes  | current_timestamp() |
```

### 17. `payments` - Pagos
```sql
| Campo          | Tipo                                              | Null | Default             |
|----------------|---------------------------------------------------|------|---------------------|
| id             | int(11)                                           | No   | AUTO_INCREMENT      |
| user_id        | int(11)                                           | No   | -                   |
| request_id     | int(11)                                           | Yes  | NULL                |
| amount         | decimal(10,2)                                     | No   | -                   |
| payment_type   | enum('membership','toolbox','event','other')      | No   | -                   |
| payment_method | varchar(50)                                       | Yes  | NULL                |
| transaction_id | varchar(255)                                      | Yes  | NULL                |
| status         | enum('pending','completed','failed','refunded')   | Yes  | pending             |
| notes          | text                                              | Yes  | NULL                |
| created_at     | timestamp                                         | Yes  | current_timestamp() |
```

### 18. `commissions` - Comisiones
```sql
| Campo            | Tipo                                    | Null | Default             |
|------------------|-----------------------------------------|------|---------------------|
| id               | int(11)                                 | No   | AUTO_INCREMENT      |
| user_id          | int(11)                                 | No   | -                   |
| referred_user_id | int(11)                                 | No   | -                   |
| amount           | decimal(10,2)                           | No   | -                   |
| level            | int(11)                                 | Yes  | 1                   |
| status           | enum('pending','paid','cancelled')      | Yes  | pending             |
| paid_at          | timestamp                               | Yes  | NULL                |
| created_at       | timestamp                               | Yes  | current_timestamp() |
```

### 19. `toolbox_services` - Servicios del Toolbox
```sql
| Campo           | Tipo                      | Null | Default             |
|-----------------|---------------------------|------|---------------------|
| id              | int(11)                   | No   | AUTO_INCREMENT      |
| name            | varchar(255)              | No   | -                   |
| description     | text                      | Yes  | NULL                |
| category        | varchar(100)              | Yes  | NULL                |
| base_price      | decimal(10,2)             | No   | -                   |
| member_price    | decimal(10,2)             | Yes  | NULL                |
| monthly_payment | decimal(10,2)             | Yes  | NULL                |
| months          | int(11)                   | Yes  | 1                   |
| icon            | varchar(100)              | Yes  | NULL                |
| status          | enum('active','inactive') | Yes  | active              |
| created_at      | timestamp                 | Yes  | current_timestamp() |
```

### 20. `toolbox_requests` - Solicitudes de Toolbox (Legacy)
```sql
| Campo        | Tipo                                                | Null | Default             |
|--------------|-----------------------------------------------------|------|---------------------|
| id           | int(11)                                             | No   | AUTO_INCREMENT      |
| user_id      | int(11)                                             | No   | -                   |
| service_id   | int(11)                                             | No   | -                   |
| details      | text                                                | Yes  | NULL                |
| total_amount | decimal(10,2)                                       | Yes  | NULL                |
| paid_amount  | decimal(10,2)                                       | Yes  | 0.00                |
| payment_plan | enum('full','monthly')                              | Yes  | full                |
| status       | enum('pending','approved','in_progress','completed')| Yes  | pending             |
| priority     | enum('low','medium','high')                         | Yes  | medium              |
| created_at   | timestamp                                           | Yes  | current_timestamp() |
| updated_at   | timestamp                                           | Yes  | current_timestamp() |
```

---

## 🔌 Endpoints de la API

### Autenticación
| Método | Endpoint | Descripción |
|--------|----------|-------------|
| POST | `/api/auth/login` | Iniciar sesión |
| POST | `/api/auth/register` | Registrar usuario |
| GET | `/api/auth/me` | Obtener usuario actual |

### Posts (Feed)
| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/api/posts` | Obtener feed |
| GET | `/api/posts/{id}` | Obtener post específico |
| POST | `/api/posts` | Crear post |
| DELETE | `/api/posts/{id}` | Eliminar post |
| POST | `/api/posts/{id}/like` | Like/Unlike post |
| GET | `/api/posts/{id}/comments` | Obtener comentarios |
| POST | `/api/posts/{id}/comments` | Agregar comentario |

### Perfil
| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/api/profile/me` | Mi perfil |
| GET | `/api/profile/{id}` | Perfil de usuario |
| PUT | `/api/profile` | Actualizar perfil |
| POST | `/api/profile/avatar` | Actualizar avatar |
| POST | `/api/profile/cover` | Actualizar portada |
| POST | `/api/profile/skills` | Actualizar skills |
| GET | `/api/profile/{id}/posts` | Posts de usuario |

### Conexiones
| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/api/connections` | Mis conexiones |
| GET | `/api/connections/pending` | Solicitudes pendientes |
| GET | `/api/connections/suggestions` | Sugerencias |
| POST | `/api/connections` | Enviar solicitud |
| POST | `/api/connections/respond` | Aceptar/Rechazar |
| DELETE | `/api/connections` | Eliminar conexión |

### Referidos
| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/api/referrals` | Mis referidos |
| GET | `/api/referrals/network` | Mi red multinivel |
| POST | `/api/referrals` | Enviar invitación |

### Proveedores Toolbox
| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/api/providers` | Listar proveedores |
| GET | `/api/providers/{id}` | Detalle de proveedor |
| GET | `/api/providers/requests` | Mis solicitudes |
| POST | `/api/providers/request` | Solicitar servicio |
| POST | `/api/providers/verify/{id}` | Verificar proveedor (admin) |

### Notificaciones
| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/api/notifications` | Mis notificaciones |
| GET | `/api/notifications/count` | Contador no leídas |
| PUT | `/api/notifications/{id}` | Marcar como leída |
| DELETE | `/api/notifications/{id}` | Eliminar |

### Puntos
| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/api/points/balance` | Mi balance |
| GET | `/api/points/history` | Historial |

### Uploads
| Método | Endpoint | Descripción |
|--------|----------|-------------|
| POST | `/api/upload` | Subir archivo |
| POST | `/api/upload/multiple` | Subir múltiples |
| DELETE | `/api/upload` | Eliminar archivo |

### Admin
| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/api/admin/stats` | Estadísticas |
| GET | `/api/admin/recent-members` | Miembros recientes |
| GET | `/api/admin/recent-requests` | Solicitudes recientes |
| GET | `/api/members/all` | Todos los miembros |
| PUT | `/api/members/status` | Cambiar estado |

---

## 📂 Estructura de Carpetas para Uploads

```
public_html/assets/
├── miembros/           # Fotos de perfil y portadas
│   └── {user_id}/
├── eventos/            # Imágenes de eventos
├── noticias/           # Imágenes de noticias
├── publicaciones/      # Media de posts
│   └── {user_id}/
├── empresas/           # Logos de empresas
├── toolbox/            # Archivos de servicios
├── recursos/           # Documentos descargables
└── general/            # Otros archivos
```

---

## 🎖️ Sistema de Badges (Insignias)

| Badge Type | Nombre | Descripción |
|------------|--------|-------------|
| `toolbox_provider` | Proveedor Verificado | Miembro verificado de la Caja de Herramientas |
| `referrer_bronze` | Referidor Bronce | 5 referidos activos |
| `referrer_silver` | Referidor Plata | 10 referidos activos |
| `referrer_gold` | Referidor Oro | 25 referidos activos |
| `referrer_platinum` | Referidor Platino | 50 referidos activos |
| `top_referrer` | Top Referidor | Top referidor del mes |
| `founding_member` | Miembro Fundador | Miembro fundador |
| `premium_member` | Miembro Premium | Miembro premium |
| `event_host` | Organizador de Eventos | Organizador de eventos |
| `active_contributor` | Contribuidor Activo | Muchos posts |
| `connector` | Conector | Muchas conexiones |
| `mentor` | Mentor | Mentor de la comunidad |

---

## 💰 Sistema de Puntos

### Cómo Ganar Puntos
| Acción | Puntos |
|--------|--------|
| Referido directo se registra | +100 |
| Referido nivel 2 se registra | +25 |
| Crear una publicación | +5 |
| Comentar en publicación | +2 |
| Asistir a evento | +20 |
| Completar perfil | +50 |

### Uso de Puntos
- Canjear por descuentos en servicios de la Caja de Herramientas
- 1 punto = $1 MXN de descuento

---

## 🛣️ Rutas del Frontend

### Rutas Públicas
| Ruta | Componente |
|------|------------|
| `/` | Home |
| `/login` | Login |

### Rutas de Admin (`/admin/*`)
| Ruta | Componente |
|------|------------|
| `/admin` | Dashboard |
| `/admin/miembros` | Members |
| `/admin/eventos` | AdminEvents |
| `/admin/noticias` | AdminNews |
| `/admin/analiticas` | Analytics |
| `/admin/empresas` | Companies |
| `/admin/red` | NetworkGenealogy |
| `/admin/recursos` | Resources |
| `/admin/toolbox/servicios` | Services |
| `/admin/toolbox/pagos` | Payments |
| `/admin/comisiones` | Commissions |
| `/admin/roles` | Roles |
| `/admin/configuracion` | Settings |

### Rutas de Miembro (`/miembro/*`)
| Ruta | Componente |
|------|------------|
| `/miembro` | MemberFeed |
| `/miembro/perfil` | MemberProfile |
| `/miembro/perfil/:userId` | MemberProfile (otro usuario) |
| `/miembro/red` | MemberNetwork |
| `/miembro/referidos` | MemberReferrals |
| `/miembro/toolbox` | MemberToolbox |
| `/miembro/puntos` | MemberPoints |
| `/miembro/mensajes` | Messages |
| `/miembro/academia` | Academy |
| `/miembro/configuracion` | BusinessProfile |

---

## 🚀 Comandos de Desarrollo

```bash
# Instalar dependencias
npm install

# Desarrollo local
npm run dev

# Build de producción
npm run build

# Preview del build
npm run preview
```

---

## 📤 Proceso de Deploy

1. **Build del frontend:**
   ```bash
   npm run build
   ```

2. **Subir a Hostinger:**
   - Contenido de `dist/` → `public_html/`
   - Carpeta `api/` → `public_html/api/`

3. **Ejecutar setup de carpetas (una vez):**
   ```
   https://albormockups.com/api/setup_folders.php
   ```

4. **Ejecutar SQL en phpMyAdmin:**
   - `api/sql/schema_member_system.sql`

---

## 📝 Notas Importantes

1. **Autenticación:** El sistema usa tokens almacenados en `localStorage` con la key `ea_token`.

2. **Contraseñas:** Las contraseñas se hashean con `password_hash()` de PHP usando `PASSWORD_BCRYPT`.

3. **CORS:** La API permite requests de cualquier origen (`Access-Control-Allow-Origin: *`).

4. **Uploads:** Los archivos se guardan en `public_html/assets/` con estructura organizada por categoría.

5. **Referidos:** El sistema soporta 2 niveles de referidos con puntos diferenciados.

---

## 🔧 Configuración de Base de Datos

Archivo: `api/config/database.php`

```php
<?php
class Database {
    private $host = "localhost";
    private $db_name = "u979547041_enaccion";
    private $username = "u979547041_enaccion";
    private $password = "TU_CONTRASEÑA_AQUI";
    public $conn;

    public function getConnection() {
        $this->conn = null;
        try {
            $this->conn = new PDO(
                "mysql:host=" . $this->host . ";dbname=" . $this->db_name,
                $this->username,
                $this->password
            );
            $this->conn->exec("set names utf8");
            $this->conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
        } catch(PDOException $exception) {
            echo "Connection error: " . $exception->getMessage();
        }
        return $this->conn;
    }
}
?>
```

---

## 📋 HISTORIAL DE ACTUALIZACIONES

### Update 2025-12-16: Sistema de Comisiones y Referidos

#### Cambios en Sistema de Referidos
**ANTES:** Sistema multinivel con 3 niveles de referidos
- Nivel 1: 15% comisión
- Nivel 2: 5% comisión  
- Nivel 3: 2% comisión

**AHORA:** Sistema simple de networking (NO multinivel)
- Solo referidos directos
- 100 puntos por cada empresario que se registre con tu código
- Mínimo 25 puntos para usar descuentos en Caja de Herramientas
- Los puntos NO son dinero, son para descuentos

#### Cambios en Tabla `commissions`
**ANTES:**
```sql
CREATE TABLE IF NOT EXISTS commissions (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    referred_user_id INT NOT NULL,
    amount DECIMAL(10,2) NOT NULL,
    level INT DEFAULT 1,  -- Ya no se usa
    status ENUM('pending','paid','cancelled') DEFAULT 'pending',
    paid_at TIMESTAMP NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

**AHORA:** La tabla `commissions` se usa para comisiones de Caja de Herramientas (no referidos)
```sql
-- Comisiones por uso de Caja de Herramientas
-- El proveedor paga comisión a Empresarios en Acción por cada servicio contratado
CREATE TABLE IF NOT EXISTS toolbox_commissions (
    id INT AUTO_INCREMENT PRIMARY KEY,
    provider_id INT NOT NULL,           -- Proveedor del servicio
    client_id INT NOT NULL,             -- Cliente que contrató
    tool_id INT NOT NULL,               -- Servicio de la Caja de Herramientas
    contact_id INT,                     -- Referencia a toolbox_contacts
    service_amount DECIMAL(10,2),       -- Monto del servicio
    commission_rate DECIMAL(5,2) DEFAULT 10.00,  -- Porcentaje de comisión (10% default)
    commission_amount DECIMAL(10,2),    -- Monto de la comisión
    status ENUM('pending','paid','cancelled') DEFAULT 'pending',
    paid_at TIMESTAMP NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (provider_id) REFERENCES users(id),
    FOREIGN KEY (client_id) REFERENCES users(id),
    FOREIGN KEY (tool_id) REFERENCES toolbox_tools(id)
);
```

#### Nuevas Tablas de Caja de Herramientas
```sql
-- Categorías de servicios
CREATE TABLE toolbox_categories (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    slug VARCHAR(100) UNIQUE,
    description TEXT,
    icon VARCHAR(50),
    color VARCHAR(20),
    sort_order INT DEFAULT 0,
    is_active BOOLEAN DEFAULT TRUE
);

-- Herramientas/Servicios de proveedores
CREATE TABLE toolbox_tools (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,               -- Proveedor
    category_id INT,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    short_description VARCHAR(500),
    price DECIMAL(10,2),
    discount_price DECIMAL(10,2),
    points_accepted BOOLEAN DEFAULT TRUE,
    max_points_discount INT DEFAULT 50,
    featured BOOLEAN DEFAULT FALSE,
    status ENUM('pending','active','inactive') DEFAULT 'pending',
    views INT DEFAULT 0,
    contacts_count INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Contactos/Solicitudes de servicios
CREATE TABLE toolbox_contacts (
    id INT AUTO_INCREMENT PRIMARY KEY,
    tool_id INT NOT NULL,
    user_id INT NOT NULL,               -- Cliente
    provider_id INT NOT NULL,           -- Proveedor
    contact_type ENUM('whatsapp','email','call') DEFAULT 'whatsapp',
    message TEXT,
    points_used INT DEFAULT 0,
    discount_applied DECIMAL(10,2) DEFAULT 0,
    status ENUM('pending','contacted','completed','cancelled') DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

#### Cambios en Frontend

**Páginas actualizadas:**
- `AdminNews.jsx` - Fondo cambiado de `bg-dark-950` a `bg-gray-50`
- `AdminEvents.jsx` - Fondo cambiado de `bg-dark-950` a `bg-gray-50`
- `AdminMembers.jsx` - Fondo cambiado de `bg-dark-950` a `bg-gray-50`
- `AdminDashboard.jsx` - Fondo cambiado de `bg-dark-950` a `bg-gray-50`
- `Commissions.jsx` - Ahora carga datos reales de API, muestra comisiones de Toolbox
- `Payments.jsx` - Ahora carga datos reales de API, sin datos hardcodeados

**Nuevos componentes:**
- `ChatWidget.jsx` - Widget flotante de mensajes tipo WhatsApp/Messenger
  - Botón flotante en esquina inferior derecha
  - Lista de conversaciones con búsqueda
  - Chat en tiempo real
  - Responsive: modal en desktop, pantalla completa en mobile

**Cambios en MemberProfile.jsx:**
- Agregado modal para enviar mensajes desde perfil de otro usuario
- Botón "Mensaje" ahora funcional

**Cambios en MemberLayout.jsx:**
- Integrado ChatWidget para mensajes flotantes
- Notificaciones cargan desde API (no hardcodeadas)

**Cambios en AdminLayout.jsx:**
- Contador de miembros dinámico desde API
- Agregado "Caja de Herramientas" al menú

#### Nuevos Endpoints de API

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/api/admin/commissions` | Obtener comisiones de Toolbox |
| GET | `/api/admin/payments` | Obtener pagos |
| GET | `/api/messages/unread` | Contador de mensajes no leídos |
| POST | `/api/messages` | Enviar mensaje |
| PUT | `/api/messages/{id}/read` | Marcar mensaje como leído |

#### Estructura de Puntos (Sistema Actual)
| Acción | Puntos |
|--------|--------|
| Referido registrado | 100 pts |
| Publicación en feed | 5 pts |
| Comentario | 2 pts |
| Mínimo para descuentos | 25 pts |

#### Estructura de Comisiones Toolbox
| Tipo de Servicio | Comisión |
|------------------|----------|
| Servicios estándar | 10% |
| Servicios premium | 15% |

---

*Documentación generada automáticamente - Empresarios en Acción © 2025*

# ShopNow - Auditoría IAM y Amazon RDS

## Descripción

Proyecto académico desarrollado para analizar los beneficios y desafíos de implementar el principio de menor privilegio mediante políticas IAM en Amazon RDS dentro de un entorno Cloud.

La simulación utiliza una plataforma ficticia de comercio electrónico denominada **ShopNow**, inspirada en arquitecturas reales de comercio electrónico.

## Objetivos

* Analizar riesgos asociados a configuraciones inseguras.
* Evaluar la aplicación del principio de menor privilegio.
* Comprender la relación entre IAM, RDS, TLS y disponibilidad.
* Documentar hallazgos de auditoría en un entorno de desarrollo.

## Arquitectura Analizada

```text
Usuarios
    │
    ▼
Aplicación Web
    │
    ▼
Backend API
    │
    ▼
Políticas IAM
    │
    ▼
Security Groups
    │
    ▼
TLS
    │
    ▼
Amazon RDS
```

## Hallazgos Principales

### Hallazgo 1

Uso de credenciales administrativas dentro de la aplicación.

```javascript
user: "admin"
password: "123456"
```

Riesgo:
Incumplimiento del principio de menor privilegio.

### Hallazgo 2

Error de conectividad detectado durante la auditoría:

```text
getaddrinfo ENOTFOUND
```

Riesgo:
Dependencia de servicios DNS y configuraciones de red.

## Tecnologías Utilizadas

* Node.js
* Git
* GitHub
* Amazon RDS (simulado)
* IAM
* TLS

## Estructura del Proyecto

* arquitectura_shopnow.txt
* conexion_insegura.js
* conexion_segura.js
* hallazgos_auditoria.md
* .env.example

## Autor

José Federico Suárez Restrepo

## Contexto Académico

Actividad desarrollada para la asignatura:

**Plataformas de Desarrollo de Software**

Corporación Universitaria Minuto de Dios – UNIMINUTO

## Repositorio

https://github.com/JOSFED16/ShopNow_Auditoria_RDS_IAM

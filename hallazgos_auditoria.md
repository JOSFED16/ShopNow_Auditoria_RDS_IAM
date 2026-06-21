# Hallazgo 1 - Conectividad hacia Amazon RDS

## Evidencia obtenida

```bash
EVIDENCIA DE AUDITORÍA:
getaddrinfo ENOTFOUND shopnow-rds.amazonaws.com

## Análisis

La aplicación intentó establecer una conexión con una instancia
de Amazon RDS utilizando un endpoint ficticio definido para
efectos de simulación.

El mensaje:

```bash
ENOTFOUND
```

indica que el sistema no logró resolver el nombre del host
solicitado mediante DNS.

## Riesgo

Aunque el error fue provocado intencionalmente para esta
auditoría, evidencia la dependencia que tiene una aplicación
moderna de servicios externos como DNS, redes y servicios Cloud.

Una configuración incorrecta puede impedir la disponibilidad
de la aplicación incluso cuando la base de datos funciona
correctamente.

## Recomendación

Verificar:

- Endpoint configurado.
- Resolución DNS.
- Reglas de red.
- Conectividad hacia Amazon RDS.

## Conceptos identificados

- AWS
- Amazon RDS
- DNS
- Disponibilidad
- Arquitectura Cloud


## Relación con la actividad

La disponibilidad de una base de datos en la nube no depende
únicamente de Amazon RDS. La correcta configuración de servicios
de red, resolución DNS y conectividad también forman parte de
una arquitectura segura y funcional.

Este hallazgo demuestra que la seguridad y la operación de un
sistema Cloud deben analizarse de manera integral y no como
componentes aislados.

# Hallazgo 2 - Principio de menor privilegio

Durante la revisión del código fuente se identificó que la
aplicación utiliza una cuenta administradora para establecer
conexiones hacia la base de datos.

Esta práctica simplifica la configuración inicial del sistema,
pero incrementa el riesgo de seguridad debido a que la aplicación
dispone de más permisos de los estrictamente necesarios para
cumplir sus funciones.

La siguiente evidencia fue encontrada durante la auditoría:

```javascript
user: "admin"
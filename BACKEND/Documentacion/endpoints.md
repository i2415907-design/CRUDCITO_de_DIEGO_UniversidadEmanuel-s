# Endpoints API - Proyecto

Base URL (local): `https://localhost:{PUERTO}/api`

Formato de respuesta: JSON

---

## Persona
- GET `/api/Persona` — Listar personas
- GET `/api/Persona/{id}` — Obtener persona por id
- POST `/api/Persona` — Crear persona
  - Body: `PersonaDto`
- PUT `/api/Persona` — Actualizar persona
  - Body: `PersonaDto` (incluye `Id`)
- DELETE `/api/Persona/{id}` — Eliminar persona

Ejemplo `PersonaDto` (request/response):
```json
{
  "id": 0,
  "idTipoDocumento": 1,
  "nombres": "Juan",
  "apellidoPaterno": "Perez",
  "apellidoMaterno": "Gomez",
  "direccion": "Calle 1",
  "telefono": "999999999",
  "userCreate": 1,
  "userUpdate": null,
  "dateCreated": null,
  "dateUpdate": null
}
```

---

## ContactoTipo
- GET `/api/ContactoTipo` — Listar tipos
- GET `/api/ContactoTipo/{id}` — Obtener por id
- POST `/api/ContactoTipo` — Crear tipo
  - Body: `ContactoTipoDto`
- PUT `/api/ContactoTipo` — Actualizar tipo
  - Body: `ContactoTipoDto`
- DELETE `/api/ContactoTipo/{id}`

Ejemplo `ContactoTipoDto`:
```json
{
  "id": 0,
  "codigo": "EMAIL",
  "descripcion": "Correo electrónico",
  "userCreate": 1
}
```

---

## PersonaContacto
- GET `/api/PersonaContacto/by-persona/{idPersona}` — Listar contactos de una persona
- GET `/api/PersonaContacto/{id}` — Obtener contacto por id
- POST `/api/PersonaContacto` — Crear contacto (dependent)
  - Body: `PersonaContactoDto`
- PUT `/api/PersonaContacto` — Actualizar contacto
  - Body: `PersonaContactoDto`
- DELETE `/api/PersonaContacto/{id}`

Ejemplo `PersonaContactoDto`:
```json
{
  "id": 0,
  "idPersona": 1,
  "idContactoTipo": 1,
  "valor": "juan@mail.com",
  "userCreate": 1
}
```

---

## Carrera
- GET `/api/Carrera`
- GET `/api/Carrera/{id}`
- POST `/api/Carrera` — Body: `CarreraDto`
- PUT `/api/Carrera` — Body: `CarreraDto`
- DELETE `/api/Carrera/{id}`

Ejemplo `CarreraDto`:
```json
{
  "id": 0,
  "codigo": "CS",
  "nombre": "Ciencia de la Computación",
  "descripcion": "Ing. en sistemas",
  "userCreate": 1
}
```

---

## Curso
- GET `/api/Curso/by-carrera/{idCarrera}` — Cursos por carrera
- GET `/api/Curso/{id}`
- POST `/api/Curso` — Body: `CursoDto`
- PUT `/api/Curso` — Body: `CursoDto`
- DELETE `/api/Curso/{id}`

Ejemplo `CursoDto`:
```json
{
  "id": 0,
  "idCarrera": 1,
  "codigo": "CS101",
  "nombre": "Introducción a Programación",
  "creditos": 4,
  "userCreate": 1
}
```

---

## Estudiante
- GET `/api/Estudiante/by-persona/{idPersona}` — Estudiante(s) de una persona
- GET `/api/Estudiante/{id}`
- POST `/api/Estudiante` — Body: `EstudianteDto`
- PUT `/api/Estudiante` — Body: `EstudianteDto`
- DELETE `/api/Estudiante/{id}`

Ejemplo `EstudianteDto`:
```json
{
  "id": 0,
  "idPersona": 1,
  "idCarrera": 1,
  "matricula": "20230001",
  "userCreate": 1
}
```

---

## Matricula
- (Actualmente no hay controlador público, pero la entidad está disponible)
- `MatriculaDto` ejemplo:
```json
{
  "id": 0,
  "idEstudiante": 1,
  "idCurso": 2,
  "nota": 14.5,
  "userCreate": 1
}
```

---

Para probar rápidamente: en desarrollo abre `https://localhost:{PUERTO}/swagger` para probar todos los endpoints.

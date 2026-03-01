# Plantillas JSON para formularios (crear / actualizar)

Copia y pega estas plantillas en tu UI para los formularios.

1) Persona - `PersonaDto`
```json
{
  "id": 0,
  "idTipoDocumento": 1,
  "nombres": "Juan",
  "apellidoPaterno": "Perez",
  "apellidoMaterno": "Gomez",
  "direccion": "Calle 1",
  "telefono": "999999999",
  "userCreate": 1
}
```

2) ContactoTipo - `ContactoTipoDto`
```json
{
  "id": 0,
  "codigo": "EMAIL",
  "descripcion": "Correo electrónico",
  "userCreate": 1
}
```

3) PersonaContacto - `PersonaContactoDto`
```json
{
  "id": 0,
  "idPersona": 1,
  "idContactoTipo": 1,
  "valor": "juan@mail.com",
  "userCreate": 1
}
```

4) Carrera - `CarreraDto`
```json
{
  "id": 0,
  "codigo": "CS",
  "nombre": "Ciencia de la Computación",
  "descripcion": "Ing. en sistemas",
  "userCreate": 1
}
```

5) Curso - `CursoDto`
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

6) Estudiante - `EstudianteDto`
```json
{
  "id": 0,
  "idPersona": 1,
  "idCarrera": 1,
  "matricula": "20230001",
  "userCreate": 1
}
```

7) Matricula - `MatriculaDto`
```json
{
  "id": 0,
  "idEstudiante": 1,
  "idCurso": 2,
  "nota": 14.5,
  "userCreate": 1
}
```



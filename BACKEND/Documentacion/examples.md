# Ejemplos de llamadas (curl y fetch)

Reemplaza `{PUERTO}` por el puerto que use tu app (el que muestre `dotnet run`).

1) Obtener todas las carreras (curl)
```
curl -k https://localhost:{PUERTO}/api/Carrera
```

1b) Fetch (JS)
```js
fetch('https://localhost:{PUERTO}/api/Carrera')
  .then(r => r.json())
  .then(data => console.log(data));
```

2) Crear carrera (curl)
```
curl -k -X POST https://localhost:{PUERTO}/api/Carrera \
  -H "Content-Type: application/json" \
  -d '{"codigo":"CS","nombre":"Ciencia de la Computación","userCreate":1}'
```

2b) Fetch (JS)
```js
fetch('https://localhost:{PUERTO}/api/Carrera', {
  method: 'POST',
  headers: {'Content-Type':'application/json'},
  body: JSON.stringify({codigo:'CS', nombre:'Ciencia de la Computación', userCreate:1})
}).then(r => r.json()).then(data => console.log(data));
```

3) Listar contactos de una persona
```
curl -k https://localhost:{PUERTO}/api/PersonaContacto/by-persona/1
```

4) Crear un contacto para persona 1
```
curl -k -X POST https://localhost:{PUERTO}/api/PersonaContacto -H "Content-Type: application/json" -d '{"idPersona":1,"idContactoTipo":1,"valor":"juan@mail.com","userCreate":1}'
```

5) Obtener cursos por carrera
```
curl -k https://localhost:{PUERTO}/api/Curso/by-carrera/1
```

6) Crear estudiante
```
curl -k -X POST https://localhost:{PUERTO}/api/Estudiante -H "Content-Type: application/json" -d '{"idPersona":1,"idCarrera":1,"matricula":"20230001","userCreate":1}'
```



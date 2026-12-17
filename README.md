# Backend de turnos y reservas

Proyecto Node.js (ESM) que implementa la clase `ServiceManager` para gestionar los servicios de un sistema de turnos y reservas. Los servicios se guardan en memoria, así que se pierden al terminar la ejecución.

## Instalación

```bash
npm install
```

## Ejecución

Creá un archivo `.env` a partir de `.env.example` y luego ejecutá:

```bash
npm start
```

## Variables de entorno

| Variable | Descripción | Ejemplo |
| --- | --- | --- |
| `PORT` | Puerto de la aplicación | `8080` |
| `NODE_ENV` | Entorno de ejecución | `development` |

Si falta alguna, la aplicación se detiene con un mensaje de error.

## Recurso `services`

Cada servicio tiene esta estructura:

```json
{
  "id": 1,
  "name": "Corte de pelo",
  "description": "Corte clásico",
  "duration": 30,
  "price": 5000,
  "category": "Peluquería",
  "available": true
}
```

- `id`: número generado automáticamente.
- `duration`: en minutos.
- `price`: valor numérico.
- `available`: booleano.

## Métodos de `ServiceManager`

```js
import ServiceManager from "./managers/ServiceManager.js";

const manager = new ServiceManager();

// Agregar un servicio (el id se genera solo; rechaza datos incompletos)
manager.addService({
  name: "Corte de pelo",
  description: "Corte clásico",
  duration: 30,
  price: 5000,
  category: "Peluquería",
  available: true,
});

// Obtener todos los servicios
manager.getServices();

// Obtener un servicio por id (devuelve null si no existe)
manager.getServiceById(1);

// Actualizar un servicio (no permite cambiar el id; devuelve null si no existe)
manager.updateService(1, { price: 6000 });

// Eliminar un servicio (devuelve null si no existe)
manager.deleteService(1);
```
import { config } from "./config/env.config.js";
import ServiceManager from "./managers/ServiceManager.js";

console.log("Puerto:", config.port, "| Entorno:", config.nodeEnv);

const manager = new ServiceManager();

console.log("--- Lista vacía ---");
console.log(manager.getServices());

console.log("--- Agregar servicio ---");
const corte = manager.addService({
  name: "Corte de pelo",
  description: "Corte clásico",
  duration: 30,
  price: 5000,
  category: "Peluquería",
  available: true,
});
console.log(corte);

console.log("--- Agregar servicio con available en false ---");
console.log(
  manager.addService({
    name: "Masaje",
    description: "Masaje relajante",
    duration: 60,
    price: 12000,
    category: "Bienestar",
    available: false,
  })
);

console.log("--- Agregar servicio incompleto (debe dar error) ---");
try {
  manager.addService({ name: "Incompleto" });
} catch (error) {
  console.log("Error:", error.message);
}

console.log("--- Buscar por id ---");
console.log(manager.getServiceById(1));
console.log(manager.getServiceById(999));

console.log("--- Actualizar (intento cambiar el id) ---");
console.log(manager.updateService(1, { price: 6000, id: 50 }));
console.log(manager.updateService(999, { price: 1 }));

console.log("--- Eliminar ---");
console.log(manager.deleteService(2));
console.log(manager.deleteService(999));

console.log("--- Precio inválido (debe dar error) ---");
try {
  manager.addService({
    name: "Prueba",
    description: "Prueba",
    duration: 30,
    price: "gratis",
    category: "Prueba",
    available: true,
  });
} catch (error) {
  console.log("Error:", error.message);
}

console.log("--- Lista final ---");
console.log(manager.getServices());
export default class ServiceManager {
  constructor() {
    this.services = [];
    this.nextId = 1;
  }

  getServices() {
    return this.services;
  }

  getServiceById(id) {
    const service = this.services.find((s) => s.id === id);
    return service || null;
  }

  addService(serviceData) {
    const requiredFields = [
      "name",
      "description",
      "duration",
      "price",
      "category",
      "available",
    ];

    if (!serviceData) {
      throw new Error("Se requieren los datos del servicio");
    }

    for (const field of requiredFields) {
      if (serviceData[field] === undefined || serviceData[field] === null) {
        throw new Error(`Falta el campo obligatorio: ${field}`);
      }
    }

    if (typeof serviceData.name !== "string" || serviceData.name.trim() === "") {
      throw new Error("name debe ser un texto no vacío");
    }

    if (
      typeof serviceData.description !== "string" ||
      serviceData.description.trim() === ""
    ) {
      throw new Error("description debe ser un texto no vacío");
    }

    if (
      typeof serviceData.category !== "string" ||
      serviceData.category.trim() === ""
    ) {
      throw new Error("category debe ser un texto no vacío");
    }

    if (typeof serviceData.duration !== "number" || serviceData.duration <= 0) {
      throw new Error("duration debe ser un número mayor a 0 (en minutos)");
    }

    if (typeof serviceData.price !== "number" || serviceData.price < 0) {
      throw new Error("price debe ser un número mayor o igual a 0");
    }

    if (typeof serviceData.available !== "boolean") {
      throw new Error("available debe ser true o false");
    }

    const newService = {
      id: this.nextId++,
      name: serviceData.name,
      description: serviceData.description,
      duration: serviceData.duration,
      price: serviceData.price,
      category: serviceData.category,
      available: serviceData.available,
    };

    this.services.push(newService);
    return newService;
  }

  updateService(id, updatedData) {
    const service = this.getServiceById(id);

    if (!service) {
      return null;
    }

    const { id: ignoredId, ...dataWithoutId } = updatedData;
    Object.assign(service, dataWithoutId);
    return service;
  }

  deleteService(id) {
    const index = this.services.findIndex((s) => s.id === id);

    if (index === -1) {
      return null;
    }

    const [deleted] = this.services.splice(index, 1);
    return deleted;
  }
}
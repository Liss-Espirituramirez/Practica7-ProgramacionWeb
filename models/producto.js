const mongoose = require('mongoose');

// Definición del esquema de Producto
const productoSchema = new mongoose.Schema({
    nombre: { type: String, required: true },
    descripcion: { type: String, required: true },
    precio: { type: Number, required: true }
});

//exportación del modelo Producto para usarlo en app.js
module.exports  = mongoose.model('Producto', productoSchema);
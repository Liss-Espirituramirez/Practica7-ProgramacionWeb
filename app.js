require('dotenv').config()

const mongoose = require('mongoose')
const express = require('express')
const app = express()
const Producto = require('./models/producto')

app.use(express.json())

// Conexión a la base de datos
mongoose.connect(process.env.MONGODB_URI)
.then(() => {
    console.log('Conexión a la base de datos establecida')
})
.catch((error) => {
    console.error('Error al conectar a la base de datos:', error)
})



// GET - Listar todos los productos
app.get('/productos', async (req, res) => {
    try {
        const productos = await Producto.find()
        res.json(productos)
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al obtener los productos' })
    }
})

// GET - Obtener un producto por id
app.get('/productos/:id', async (req, res) => {
    try {
        
        const producto = await Producto.findById(req.params.id)

    if (!producto) {
        return res.status(404).json({ mensaje: 'Producto no encontrado' })
    }

        res.json(producto)
    } catch (error) {
        res.status(400).json({ mensaje: 'Id inválido' })
    }
})


// ============================================================
// PRÁCTICA 6: Completa los siguientes métodos de la API
// ============================================================

// TODO: POST /productos - Crear nuevo producto
     app.post('/productos', async (req, res) => {

        try {
            const { nombre, descripcion, precio } = req.body
       
        
        // validación de datos
        if (!nombre || !descripcion || precio === undefined || precio === '') {
            return res.status(400).json({
                mensaje: 'Todos los campos son obligatorios'
            })
        }
             const precioNumero = parseFloat(precio)

          // El precio debe ser mayor que 0
          if (isNaN(precioNumero) || precioNumero <= 0) {
              return res.status(400).json({
                mensaje: 'El precio debe ser un número mayor que 0'
        })
    }

    // Guardar en la base de datos

    const nuevoProducto = await Producto.create({
         nombre,
         descripcion,
         precio: precioNumero
    })

    res .status(201).json(nuevoProducto)
    }catch (error) {
        res.status(400).json({ mensaje: 'No se pudo crear el producto' })
    }

}) 

// TODO: PUT /productos/:id - Actualizar producto

app.put('/productos/:id', async (req, res) => {
   try {
    const { nombre, descripcion, precio} = req.body

    // Validacion de los campos
    if (!nombre || !descripcion || precio === undefined || precio === '') {
        return res.status(400).json({
            mensaje: 'Todos los campos son obligatorios'
        })
    }

    const PrecioNumero = parseFloat(precio)

    //El precio debe ser mayor que 0
    if (isNaN(PrecioNumero) || PrecioNumero <= 0) {
        return res.status(400).json({
            mensaje: 'El precio debe ser un número mayor que 0'
        })
    }

    // Reemplazar datos con el mismo id
    const productoActualizado = await Producto.findByIdAndUpdate(
        req.params.id,
        {
            nombre,
            descripcion,
            precio: PrecioNumero
        },
        { new: true, runValidators: true }
    )

    if (!productoActualizado) {
        return res.status(404).json({ mensaje: 'Producto no encontrado' })
    }

    res.status(200).json(productoActualizado)
    } catch (error) {
        res.status(400).json({ mensaje: 'Id inválido' })
}

})

// TODO: DELETE /productos/:id - Eliminar producto

app.delete('/productos/:id', async (req, res) => {
   
    try {
        const productoEliminado = await Producto.findByIdAndDelete(req.params.id)
        if (!productoEliminado) {
            return res.status(404).json({ mensaje: 'Producto no encontrado' })
        }
        res.status(200).json({
            mensaje: 'Producto eliminado',
            producto: productoEliminado
        })
    } catch (error) {
        res.status(400).json({ mensaje: 'Error al eliminar el producto' })
    }
})

const PORT = process.env.PORT || 3000
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`)
})

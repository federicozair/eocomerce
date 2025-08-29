import { Request, Response } from 'express'
import { Product } from '../models/Product'

// Crear un nuevo producto
export const createProduct = async (req: Request, res: Response) => {
  try {
    const product = new Product(req.body)
    const saved = await product.save()
    res.status(201).json(saved)
  } catch (err) {
    res.status(500).json({ error: 'Error al crear producto' })
  }
}

// Obtener todos los productos
export const getProducts = async (_req: Request, res: Response) => {
  try {
    const products = await Product.find().limit(50).lean()
    res.json(products)
  } catch (err) {
    res.status(500).json({ error: 'Error al obtener productos' })
  }
}

// Obtener un producto por ID
export const getProductById = async (req: Request, res: Response) => {
  try {
    const product = await Product.findById(req.params.id).lean()
    if (!product) return res.status(404).json({ message: 'Producto no encontrado' })
    res.json(product)
  } catch {
    res.status(500).json({ error: 'Error al obtener producto por ID' })
  }
}

// Seedear productos de ejemplo con imágenes públicas
export const seedProducts = async (_req: Request, res: Response) => {
  try {
    const count = await Product.countDocuments()
    if (count > 0) return res.json({ message: 'Ya hay productos' })

    await Product.create([
      {
        name: 'Zapatillas Urbanas',
        description: 'Diseño moderno, cómodas.',
        price: 7990,
        currency: 'ARS',
        category: 'calzado',
        stock: 32,
        images: ['https://images.unsplash.com/photo-1600180758890-3c9e1b3c6c3f?auto=format&fit=crop&w=800&q=80']
      },
      {
        name: 'Remera Básica',
        description: 'Algodón peinado.',
        price: 3990,
        currency: 'ARS',
        category: 'indumentaria',
        stock: 120,
        images: ['https://images.unsplash.com/photo-1618354691214-0b7e7e7a2f9e?auto=format&fit=crop&w=800&q=80']
      },
      {
        name: 'Auriculares Bluetooth',
        description: 'Sonido envolvente y batería duradera.',
        price: 8990,
        currency: 'ARS',
        category: 'tecnología',
        stock: 20,
        images: ['https://unsplash.com/es/fotos/auriculares-inalambricos-jbl-negros-con-lente-de-zoom-negro-pqMG6qAEZY4']
      }
    ])

    res.json({ message: 'Seed OK' })
  } catch {
    res.status(500).json({ error: 'Error al seedear productos' })
  }
}

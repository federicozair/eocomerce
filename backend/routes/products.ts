import { Router } from "express"
import { createProduct, getProducts } from "../controllers/productController"
import Product from "../models/Product"

const router = Router()

// Crear producto y listar
router.post("/", createProduct)
router.get("/", getProducts)

// Obtener producto por ID
router.get("/:id", async (req, res) => {
  try {
    const product = await Product.findById(req.params.id)
    if (!product) return res.status(404).json({ error: "Producto no encontrado" })
    res.json(product)
  } catch {
    res.status(500).json({ error: "Error al obtener producto" })
  }
})

// Seed de 15 productos (solo dev)
router.get("/seed/dev/once", async (_req, res) => {
  try {
    const count = await Product.countDocuments()
    if (count > 0) return res.status(400).json({ message: "Ya existen productos" })

    const products = [
      {
        name: "Classic White Sneakers",
        description: "Zapatillas blancas clásicas, combinan con todo. Suela de goma y capellada de cuero sintético.",
        price: 59.99,
        image: "https://source.unsplash.com/800x800/?white-sneakers&sig=1",
        category: "Zapatillas",
        stock: 25
      },
      {
        name: "Black Running Shoes",
        description: "Zapatillas de running negras, livianas y con buena amortiguación para tus entrenos.",
        price: 89.9,
        image: "https://source.unsplash.com/800x800/?running-shoes&sig=2",
        category: "Zapatillas",
        stock: 18
      },
      {
        name: "High-Top Street Sneakers",
        description: "High-top estilo urbano, agarre firme y diseño agresivo.",
        price: 79.5,
        image: "https://source.unsplash.com/800x800/?high-top-sneakers&sig=3",
        category: "Zapatillas",
        stock: 12
      },
      {
        name: "Trail Runner Pro",
        description: "Zapatillas trail con suela de alto agarre y protección en puntera.",
        price: 99.0,
        image: "https://source.unsplash.com/800x800/?trail-running-shoes&sig=4",
        category: "Zapatillas",
        stock: 10
      },
      {
        name: "Canvas Low Sneakers",
        description: "Clásicas de lona bajas, frescas y livianas para todos los días.",
        price: 49.0,
        image: "https://source.unsplash.com/800x800/?canvas-sneakers&sig=5",
        category: "Zapatillas",
        stock: 30
      },
      {
        name: "Premium Denim Jacket",
        description: "Campera de jean premium con lavado medio y costuras reforzadas.",
        price: 120.0,
        image: "https://source.unsplash.com/800x800/?denim-jacket&sig=6",
        category: "Ropa",
        stock: 8
      },
      {
        name: "Oversized Hoodie",
        description: "Buzo con capucha oversize, algodón suave, ideal para media estación.",
        price: 69.9,
        image: "https://source.unsplash.com/800x800/?hoodie&sig=7",
        category: "Ropa",
        stock: 20
      },
      {
        name: "Graphic Tee",
        description: "Remera con print gráfico en serigrafía, fit regular.",
        price: 29.9,
        image: "https://source.unsplash.com/800x800/?tshirt,graphic&sig=8",
        category: "Ropa",
        stock: 50
      },
      {
        name: "Slim Fit Jeans",
        description: "Jean slim fit con elastano, cómodo y versátil.",
        price: 79.0,
        image: "https://source.unsplash.com/800x800/?jeans&sig=9",
        category: "Ropa",
        stock: 22
      },
      {
        name: "Summer Dress",
        description: "Vestido veraniego liviano con vuelo suave, ideal días cálidos.",
        price: 65.0,
        image: "https://source.unsplash.com/800x800/?summer-dress&sig=10",
        category: "Ropa",
        stock: 14
      },
      {
        name: "Athletic Leggings",
        description: "Calzas deportivas con compresión moderada y costuras planas.",
        price: 45.0,
        image: "https://source.unsplash.com/800x800/?leggings&sig=11",
        category: "Ropa",
        stock: 26
      },
      {
        name: "Classic Polo",
        description: "Polo clásico de piqué con cuello y botones de nácar.",
        price: 39.0,
        image: "https://source.unsplash.com/800x800/?polo-shirt&sig=12",
        category: "Ropa",
        stock: 28
      },
      {
        name: "Puffer Jacket",
        description: "Campera puffer liviana, abrigo alto y poco volumen.",
        price: 149.0,
        image: "https://source.unsplash.com/800x800/?puffer-jacket&sig=13",
        category: "Ropa",
        stock: 9
      },
      {
        name: "Training Shorts",
        description: "Short deportivo con tela respirable y bolsillos laterales.",
        price: 35.0,
        image: "https://source.unsplash.com/800x800/?training-shorts&sig=14",
        category: "Ropa",
        stock: 32
      },
      {
        name: "Knit Sweater",
        description: "Suéter tejido con patrón clásico, textura suave y agradable.",
        price: 89.0,
        image: "https://source.unsplash.com/800x800/?knit-sweater&sig=15",
        category: "Ropa",
        stock: 16
      }
    ]

    const created = await Product.insertMany(products)
    res.json({ inserted: created.length, products: created })
  } catch (e) {
    res.status(500).json({ error: "Error al seedear productos" })
  }
})

export default router

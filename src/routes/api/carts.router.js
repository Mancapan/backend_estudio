/*
Enrutador de carts usando express.router() y verbos http get-post-put
*/

import { Router } from "express";
import path from "path";
import { CartManager } from "../../managers/cartManager.js";
import { ProductManager } from "../../managers/productManager.js";

const router = Router();
// rutas para almacenar en CARPETA DATA
const cartsPath = path.resolve("src/data/carts.json");
const productsPath = path.resolve("src/data/products.json");

const cartManager = new CartManager(cartsPath);
const productManager = new ProductManager(productsPath);

// POST /api/carts -> crear un carrito
router.post("/", async (req, res) => {
  try {
    const cart = await cartManager.createCart();
    return res.status(201).json({ status: "success", payload: cart });
  } catch (error) {
    return res.status(500).json({ status: "error", error: error.message });
  }
});

// GET /api/carts/:cid -> listar productos del carrito
router.get("/:cid", async (req, res) => {
  try {
    const cid = Number(req.params.cid);
    if (Number.isNaN(cid)) {
      return res.status(400).json({ status: "error", error: "cid debe ser numérico" });
    }

    const cart = await cartManager.getCartById(cid);
    if (!cart) {
      return res.status(404).json({ status: "error", error: "Carrito no encontrado" });
    }

    return res.json({ status: "success", payload: cart.products });
  } catch (error) {
    return res.status(500).json({ status: "error", error: error.message });
  }
});

// POST /api/carts/:cid/product/:pid -> agregar producto o aumentar cantidad productos carrito
router.post("/:cid/product/:pid", async (req, res) => {
  try {
    const cid = Number(req.params.cid);
    const pid = Number(req.params.pid);

    if (Number.isNaN(cid) || Number.isNaN(pid)) {
      return res.status(400).json({ status: "error", error: "cid y pid deben ser numéricos" });
    }

    const product = await productManager.getProductById(pid);
    if (!product) {
      return res.status(404).json({ status: "error", error: "Producto no existe" });
    }

    const cart = await cartManager.addProductToCart(cid, pid);
    if (!cart) {
      return res.status(404).json({ status: "error", error: "Carrito no encontrado" });
    }

    return res.json({ status: "success", payload: cart });
  } catch (error) {
    return res.status(500).json({ status: "error", error: error.message });
  }
});

// GET /api/carts/:cid/products -> carrito con productos detallados
router.get("/:cid/products", async (req, res) => {
  try {
    const cid = Number(req.params.cid);

    if (Number.isNaN(cid)) {
      return res.status(400).json({
        status: "error",
        error: "cid debe ser numérico"
      });
    }

    const result = await cartManager.getCartProductsDetailed(cid, productManager);

    if (!result) {
      return res.status(404).json({
        status: "error",
        error: "Carrito no encontrado"
      });
    }

    return res.json({
      status: "success",
      payload: result
    });

  } catch (error) {
    return res.status(500).json({
      status: "error",
      error: error.message
    });
  }
});



export default router;

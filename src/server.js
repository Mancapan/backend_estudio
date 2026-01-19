import express from 'express';
import cartsRouter from "./routes/carts.router.js";
import productsRouter from "./routes/products.router.js";


const app = express();
app.use(express.json()) // solicitud en formato JSON (middleware)
const PORT = 8080;

app.use("/api/products",productsRouter);
app.use("/api/carts",cartsRouter);


// ruta para pruebaq para mostar en POSTMAN
app.get("/", (req, res) => {
  res.send("A Entregable 1 coder-house = API funcionando: /api/products y /api/carts");
});

app.listen(PORT,()=>{
  console.log(`Servidor corriento en puerto ${PORT}`);  
});


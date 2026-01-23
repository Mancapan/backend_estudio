import express from 'express';
import apiRouter from './routes/index.router.js';


const app = express();

/**
 * Middlewares:

permite:
Recibir JSON (Postman, Fetch)
Recibir formularios HTML
Evitar errores por req.body undefined

 */

app.use(express.json()) // solicitud en formato JSON (middleware)
app.use(express.urlencoded({extended:true})); // extended: true = permite objetos y arrays anidados

// proccess.cwd = entrega el directorio actual de trabajo
app.use(express.static(`${process.cwd()}/src/public`)); // archivos estaticos en carpeta public (queda accesible directamente desde el navegador.http://localhost:8080/index.html)


const PORT = 8080;

/*
app.use("/api/products",productsRouter);
app.use("/api/carts",cartsRouter);
*/

app.use('/api',apiRouter);

// ruta para pruebaq para mostar en POSTMAN

/*
app.get("/", (req, res) => {
  res.send("Entregable 1 coder-house = API funcionando: /api/products y /api/carts");
});
*/

app.listen(PORT,()=>{
  console.log(`Servidor corriento en puerto ${PORT}`);  
});


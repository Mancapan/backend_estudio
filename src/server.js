import express from 'express';
import { engine } from 'express-handlebars'; // ← Importación correcta
import apiRouter from './routes/api/index.router.js';
import viewsRouter from './routes/views/views.router.js';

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



// Handlebars - Configuración CORRECTA
app.engine('handlebars', engine({
  defaultLayout: 'main',
  layoutsDir: `${process.cwd()}/src/views/layouts` //  carpeta donde están los layouts (plantillas base)
}));
app.set('views', `${process.cwd()}/src/views`); // Define la carpeta donde Express buscará todas las vistas/plantillas. archivos .handlebars (vista1.handlebars, productos.handlebars, etc.)
app.set('view engine', 'handlebars');

// proccess.cwd = entrega el directorio actual de trabajo
app.use(express.static(`${process.cwd()}/src/public`)); // archivos estaticos en carpeta public (queda accesible directamente desde el navegador.http://localhost:8080/index.html)


const PORT = 8080;


app.use('/api',apiRouter);
app.use('/',viewsRouter);

// ruta para pruebaq para mostar en POSTMAN

/*
app.get("/", (req, res) => {
  res.send("Entregable 1 coder-house = API funcionando: /api/products y /api/carts");
});
*/

 const httpserver = app.listen(PORT,()=>{
  console.log(`Servidor corriento en puerto ${PORT}`);  
});

import express from 'express';

const app = express();
app.use(express.json()) // solicitud en formato JSON (middleware)
const PORT = 8080;


app.listen(PORT,()=>{
  console.log(`Servidor corriento en puerto ${PORT}`);  
});
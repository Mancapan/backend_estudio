import { Router } from "express";

const router = Router();

router.get('/vista1', (req,res)=>{
    res.render('vista1');
});


router.get('/vista2', (req,res)=>{

   const user ={
    nombre: 'Miguel',
    Apellido: 'Andrade'
   } 

   res.render('vista2',{user});
});


// Simular datos de usuarios (luego los obtendrás de MongoDB)
const usuariosMock = [
  {
    id: 1,
    nombre: "Juan Pérezoso",
    email: "juan@example.com",
    edad: 28,
    ciudad: "Viña del Mar",
    rol: "admin",
    activo: true,
    avatar: "https://i.pravatar.cc/150?img=12"
  },
  {
    id: 2,
    nombre: "María González",
    email: "maria@example.com",
    edad: 32,
    ciudad: "Valparaíso",
    rol: "usuario",
    activo: true,
    avatar: "https://i.pravatar.cc/150?img=45"
  },
  {
    id: 3,
    nombre: "Carlos Rojas",
    email: "carlos@example.com",
    edad: 25,
    ciudad: "Santiago",
    rol: "usuario",
    activo: false,
    avatar: "https://i.pravatar.cc/150?img=33"
  },
  {
    id: 4,
    nombre: "Ana Martínez",
    email: "ana@example.com",
    edad: 29,
    ciudad: "Concepción",
    rol: "moderador",
    activo: true,
    avatar: "https://i.pravatar.cc/150?img=25"
  }
];


router.get("/vista3", (req, res) => {
  res.render("vista3", { 
    title: "Lista de Usuarios",
    usuarios: usuariosMock,
    totalUsuarios: usuariosMock.length,
    usuariosActivos: usuariosMock.filter(u => u.activo).length
  });
});

export default router;
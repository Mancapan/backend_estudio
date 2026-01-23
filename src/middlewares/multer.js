import multer from 'multer';

/**
 * Codigo obtenido de docuentación oficial multer https://www.npmjs.com/package/multer
 *Multer se utiliza para manejar formularios multipart/form-data, especialmente para la subida de archivos en Express
 */

const storage = multer.diskStorage({   // diskStorage indica que los archivos se guardarán físicamente en el disco del servidor (no en memoria).
  destination: function (req, file, cb) {

/**
 req  -> objeto de la petición HTTP
file -> información del archivo subido (nombre, tipo, etc.)
cb   -> callback obligatorio de Multer
*/

cb(null, `${process.cwd()}/src/public/uploads`) //  La carpeta debe existir previamente

  },
  filename: function (req, file, cb) {
    //const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9)
    //cb(null, file.fieldname + '-' + uniqueSuffix)

    cb(null,file.originalname) // guardar archivos con el nombre original
  }
})

const upload = multer({ storage: storage }) // "upload" será el middleware que se usa en las rutas

export default upload;
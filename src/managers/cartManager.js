import fs from 'fs/promises';

export class CartManager{

constructor(path){
this.path = path;
}

async _readFile() {
  try {
    const data = await fs.readFile(this.path, "utf-8");
    return JSON.parse(data || "[]");
  } catch (error) {
    if (error.code === "ENOENT") {
      return [];
    }
    throw error;
  }
}

async _writeFile(data){
try{
    await fs.writeFile(this.path, JSON.stringify(data, null,2));
}catch(error){
    throw new Error("Error al escribir archivo", error.message);
}
}

  generarId(carts) {
    const maxId = carts.reduce((max, prod) => (prod.id > max ? prod.id : max), 0);
    return maxId + 1;
  }


 async createCart(){

   const carro =  await this._readFile();
   const newCart ={
    id: this.generarId(carro),
    products: []
   };

   carro.push(newCart)
   await this._writeFile(carro);
   return newCart;
  }

async getCartById(id){
  const cartId = Number(id);

  const carts = await this._readFile();
  const cart = carts.find(c => c.id === cartId);

  if (!cart) {
    throw new Error("Carro no encontrado!");
  }

  return cart;
}

 async addProductToCart(cid, pid) {
    const carts = await this._readFile();

    const cartIndex = carts.findIndex((c) => c.id === cid);
    if (cartIndex === -1) return null;

    const cart = carts[cartIndex];

    const itemIndex = cart.products.findIndex((item) => item.product === pid);

    if (itemIndex === -1) {
      cart.products.push({ product: pid, quantity: 1 });
    } else {
      cart.products[itemIndex].quantity += 1;
    }

    carts[cartIndex] = cart;
    await this._writeFile(carts);

    return cart;
  }

// detalle de carritos con productos
async getCartProductsDetailed(cid, productManager) {
  const carts = await this._readFile();

  const cart = carts.find(c => c.id === cid);
  if (!cart) return null;

  // efectuamos multiples promesas (operaciones asyncronas) y obtenemos resultados juntos
  const detailedProducts = await Promise.all(
    cart.products.map(async item => {
      const product = await productManager.getProductById(item.product);

      return {
        product: {
          id: product.id,
          title: product.title,
          price: product.price
        },
        quantity: item.quantity
      };
    })
  );

  return detailedProducts;
}





}// fin class cartManager
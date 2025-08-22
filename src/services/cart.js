//adiconar um item no carrinho
async function addItem(userCart, item) {
  userCart.push(item);
}

//calcular o total do carrinho
async function calculateTotal(userCart) {
  console.log("\nShopee Cart TOTAL IS:");
  const result = userCart.reduce((total, item) => total + item.subtotal(), 0);
  console.log(`R$ ${result}`);
}

//deletar item do carrinho - botao de excluir
async function deleteItem(userCart, name) {
  const index = userCart.findIndex((item) => item.name === name);
  if (index != -1) {
    userCart.splice(index, 1);
  }
}

//remover um item - diminuir um item
async function removeItem(userCart, item) {
  const indexFound = userCart.findIndex((p) => p.name === item.name);

  if (indexFound === -1) {
    console.log("Item não encontrado");
    return;
  }

  if (userCart[indexFound].quantity > 1) {
    userCart[indexFound].quantity -= 1;
  } else if (userCart[indexFound].quantity === 1) {
    userCart.splice(indexFound, 1);
  }
}

async function displayCart(userCart) {
  console.log("\nShopee cart list:");
  userCart.forEach((item, index) => {
    console.log(
      `\n${index + 1}. ${item.name} - R$ ${item.price} | ${
        item.quantity
      }x | Subtotal: R$ ${item.subtotal()}`
    );
  });
}
export { addItem, calculateTotal, deleteItem, removeItem, displayCart };

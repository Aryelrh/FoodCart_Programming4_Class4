// Estado del carrito
const cart = [];

const foodList = document.getElementById("food-list");
const cartItems = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");
const btnClear = document.getElementById("btn-clear");
const btnLoadApi = document.getElementById("btn-load-api");
const apiResult = document.getElementById("api-result");

foodList.addEventListener("click", (event) => {
  //Identificar que es el target?
  if (!event.target.classList.contains("btn-add")) return;
  //Que hace el closest?
  const card = event.target.closest(".food-card");
  const item = {
    id: card.dataset.id,
    name: card.dataset.name,
    price: Number(card.dataset.price),
    qty: 1,
  };

  // TODO CLASE:
  // 1) Buscar si el item ya existe en cart
  // 2) Si existe, aumentar qty
  // 3) Si no existe, hacer push al array
  // 4) Llamar renderCart()
  const existingItem = cart.find((cartItem) => cartItem.id == item.id);
  if (existingItem) {
    existingItem.qty++;
  } else {
    cart.push(item);
  }

  renderCart();

  console.log("Producto seleccionado:", item);
});

btnClear.addEventListener("click", () => {
  // TODO CLASE:
  // Vaciar array cart sin reasignar referencia
  // Luego volver a pintar carrito

  cart.length = 0;
  cartItems.innerHTML = "";
  cartTotal.textContent = "₡ 0";

  console.log("Carrito vaciado (pendiente implementar)");
});

function renderCart() {
  // TODO CLASE:
  // - Limpiar cartItems.innerHTML
  // - Recorrer cart y crear <li>
  // - Calcular total = sum(price * qty)
  // - Mostrar total en cartTotal

  if (cart.length == 0) return;

  cartItems.innerHTML = "";

  let totalCost = 0;

  cart.forEach((item) => {
    cartItems.innerHTML += `<li>${item.name} x${item.qty} - ₡${item.price * item.qty} </li>`;
    totalCost += item.price * item.qty;
  });

  cartTotal.textContent = `₡ ${totalCost}`;
}

btnLoadApi.addEventListener("click", async () => {
  apiResult.textContent = "Cargando...";

  try {
    // TODO CLASE FETCH:
    // 1) Hacer fetch a una API (ej: https://fakestoreapi.com/products?limit=3)
    // 2) Convertir respuesta con .json()
    // 3) Mostrar algunos campos en apiResult

    const response = await fetch("https://fakestoreapi.com/products?limit=3");
    // Falta convertir a JSON y renderizar bien
    apiResult.textContent =
      "Fetch hecho, falta terminar el procesamiento en clase.";
  } catch (error) {
    apiResult.textContent = "Error al consultar API";
    console.error(error);
  }
});

renderCart();

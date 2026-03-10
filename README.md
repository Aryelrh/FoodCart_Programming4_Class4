# Guía de clase: Carrito + Fetch (Programación IV)

## Objetivo
Completar la lógica faltante en `js/app.js` para practicar:
- Eventos en DOM
- Manejo de arrays/objetos
- Renderizado dinámico en HTML
- Consumo de API con `fetch`

## Archivos del ejercicio
- `index.html`
- `css/styles.css`
- `js/app.js`

## Estructura sugerida

### 1. Lectura inicial
1. Abrir `index.html` en el navegador.
2. Identificar secciones: menú, carrito y práctica fetch.
3. Revisar `js/app.js` y ubicar los `TODO`.

Preguntas guía:
- ¿Qué elementos se obtienen con `getElementById`?
- ¿Qué parte del código escucha los clics en botones de agregar?

### 2. Agregar al carrito
Completar la lógica en el `addEventListener` de `foodList`.

Pasos esperados:
1. Buscar si el producto ya existe en `cart` (`find`).
2. Si existe, aumentar `qty`.
3. Si no existe, agregar con `cart.push(item)`.
4. Llamar a `renderCart()`.

Preguntas guía:
- ¿Por qué usamos `closest(".food-card")`?
- ¿Cuál es la diferencia entre `find` y `filter` para este caso?
- ¿Por qué convertir el precio a número?

### 3. Render del carrito
Completar `renderCart()`:
1. Limpiar `cartItems.innerHTML`.
2. Recorrer `cart` y crear `<li>` por producto.
3. Calcular subtotal por producto (`price * qty`).
4. Acumular total general.
5. Actualizar `cartTotal`.

Preguntas guía:
- ¿Qué ocurre si no se limpia `innerHTML`?
- ¿Conviene calcular el total al agregar o al renderizar?

### 4. Vaciar carrito 
Completar evento de `btnClear`:
1. Vaciar array sin romper referencia (`cart.length = 0`).
2. Llamar `renderCart()`.

Pregunta guía:
- ¿Por qué usar `cart.length = 0` en vez de `cart = []`?

### 5. Fetch básico 
Completar el bloque de `btnLoadApi`:
1. Esperar la respuesta de `fetch`.
2. Convertir con `await response.json()`.
3. Mostrar algunos campos en `apiResult`.

Sugerencia:
- Usar `map` + `join("\n")` para pintar resultados.

Preguntas guía:
- ¿Qué diferencia hay entre `response` y `data`?
- ¿Qué tipo de dato devuelve `.json()`?
- ¿Qué errores podrían aparecer en tiempo de ejecución?


## Checklist final
- [ ] Se agrega producto nuevo al carrito.
- [ ] Si ya existe, aumenta `qty`.
- [ ] El total se actualiza correctamente.
- [ ] Vaciar carrito funciona.
- [ ] Fetch obtiene y muestra datos de la API.


## Retos
1. Botón para disminuir cantidad (`-1`).
2. Eliminar producto individual.
3. Guardar/restaurar carrito con `localStorage`.
4. Mostrar contador total de ítems.
5. Formatear moneda con `Intl.NumberFormat`.
6. Agregar los elemetos seleccionados del API como platillos usando las clases ya realizadas
7. Manejo de geolocalización - Que muestre el lugar donde se encuentra el usuario, footer - header 
8. Trabajar con fechas y momentos  Cuando se agrega una orden, mostrar hace cuanto se hizo, que se actualice cada 10 segundos 
10. Crear etiquetas a los platillos. `Comida mexicada`, `Comida rápida`, etc, que se pueda filtrar por la categoría o categorias seleccionadas.

## En caso de querer prácticar más sobre el tema.

- Iniciar un proyecto desde 0, ahora basado en cursos de  lenguajes de programación y tecnologías, donde exista un CART para comprar cursos, los cursos pueden tener descuento, además deben poder apartarse, o hacer una reserva, debido que cada curso tiene un número limitado de cupos, guardar la información en localStorage, pero la reservación trabajala en sessionStorage, si el usuario cierra la pestaña ya pierde la reserva y se libera el cupo. El comprar y reservar deben de verse distinto en el carrito.





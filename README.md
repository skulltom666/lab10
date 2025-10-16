# lab10

# Entendiendo lo básico de un servidor web con Express y MySQL

## 1. ¿Por qué las operaciones CRUD son la base de toda aplicación web?

Porque son como el abecé de cualquier sistema que maneje datos. CRUD significa:

- Create → crear nuevos datos (como registrar un producto).
- Read → leer datos (mostrar la lista de productos).
- Update → actualizar datos (editar el precio o la categoría).
- Delete → eliminar datos (borrar un producto que ya no se vende).

Sin estas operaciones, tu app no puede interactuar con la información. Es como tener una tienda sin poder agregar, ver, modificar o quitar productos. Todo sistema, desde redes sociales hasta sistemas de inventario, gira en torno a estas cuatro acciones.

---

## 2. ¿Qué ventajas tiene Express frente a programar un servidor desde cero?

Express es como tener una caja de herramientas lista para usar. Si te lanzas a programar un servidor desde cero con Node.js puro, te toca manejar rutas, cabeceras, respuestas, errores... todo manualmente.

Con Express, en cambio:

- Puedes crear rutas con una sola línea.
- Manejas errores y middleware de forma ordenada.
- Se integra fácil con bases de datos, autenticación, y más.
- Tiene una comunidad enorme, así que siempre hay soluciones y ejemplos.

En resumen, Express te ahorra tiempo, dolores de cabeza y te deja enfocarte en lo que realmente importa: la lógica de tu aplicación.

---

## 3. ¿Cómo se complementa el trabajo del servidor con la base de datos?

El servidor es como el mesero, y la base de datos es la cocina. Tú (el cliente) haces un pedido, el servidor lo recibe y va a la base de datos a buscar lo que pediste. Luego te lo devuelve bien presentado.

Por ejemplo:

- El frontend pide “muéstrame los productos de la categoría ‘bebidas’”.
- El servidor recibe esa solicitud, hace una consulta SQL a la base de datos.
- La base de datos responde con los datos.
- El servidor los empaqueta en JSON y se los manda al frontend.

Así trabajan en equipo: el servidor organiza y entrega, y la base de datos guarda y responde.

---


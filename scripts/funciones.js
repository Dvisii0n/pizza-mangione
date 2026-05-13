import componentes from "./componentes.js";
import { productosFake } from "./fakeData.js";
import { obtenerSubtotalCarrito } from "./utils.js";
import globales from "./globales.js";

async function realizarPedido() {
	const carrito = JSON.parse(localStorage.getItem("carrito"));
	const objPedido = {
		id_cliente: globales.ID_CLIENTE,
		total: obtenerSubtotalCarrito(carrito) + globales.COSTO_ENVIO,
		estado: "EN_PROCESO",
		carrito: carrito,
	};
	await guardarPedido(objPedido);
}

async function guardarPedido(data) {
	try {
		const response = await fetch(`${globales.BASE_URL}/guardar_pedido.php`, {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify(data),
		});
		const result = await response.text();
		console.log(result);
	} catch (error) {
		throw error;
	}
}

async function obtenerProductos() {
	try {
		const response = await fetch(`${globales.BASE_URL}/productos.php`, {
			method: "GET",
		});
		const result = await response.json();
		return result;
	} catch (error) {
		throw error;
	}
}

function agregarAcarrito(infoProd) {
	const prodQuery = `[data-id="${infoProd.id}"]>.prod-contenedor`;
	const prodSelect = document.querySelector(`${prodQuery}>.prod-select`);
	const tamaño = prodSelect.value;
	const cargoExtra = document
		.querySelector(`${prodQuery}>.prod-select>option[value="${tamaño}"]`)
		.getAttribute("extra");
	const cantidad = document.querySelector(
		`${prodQuery}>.prod-selector-cantidad>.prod-cantidad`,
	).value;

	const subtotal =
		(parseInt(infoProd.precio_base) + parseInt(cargoExtra)) *
		parseInt(cantidad);

	const datosTarjeta = {
		id: infoProd.id,
		imagen: infoProd.imagen,
		nombre: infoProd.nombre,
		cantidad: cantidad,
		subtotal: subtotal,
		tamaño: tamaño,
	};

	const objDatos = {
		id: infoProd.id,
		cantidad: cantidad,
		subtotal: subtotal,
		tamaño: tamaño,
	};

	const tarjetaCarrito = componentes.crearTarjetaCarrito(datosTarjeta);
	document.querySelector(".carrito-pedido").appendChild(tarjetaCarrito);

	const carrito = JSON.parse(localStorage.getItem("carrito"));
	carrito.push(objDatos);
	const carritoString = JSON.stringify(carrito);
	localStorage.setItem("carrito", carritoString);

	const subtotalCarrito = obtenerSubtotalCarrito(carrito);
	const total = subtotalCarrito + globales.COSTO_ENVIO;
	document.querySelector(".carrito-sub.cantidad").textContent =
		"$" + subtotalCarrito;
	document.querySelector(".carrito-total.cantidad").textContent = "$" + total;
}

export { realizarPedido, agregarAcarrito, obtenerProductos, guardarPedido };

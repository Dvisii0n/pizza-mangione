import { capitalizar, crearObjetoDeParrafos } from "./utils.js";
import { obtenerSubtotalCarrito, formatearFecha } from "./utils.js";
import globales from "./globales.js";
import { agregarAcarrito } from "./funciones.js";

function crearTarjetaProducto(infoProd) {
	const tarjeta = document.createElement("div");
	tarjeta.className = "tarjetaProd";
	tarjeta.setAttribute("data-id", infoProd.id);

	const img = document.createElement("img");
	img.className = "prod-img";
	img.src = infoProd.imagen;
	tarjeta.appendChild(img);

	const contenedor = document.createElement("div");
	contenedor.className = "prod-contenedor";
	const parrafos = crearObjetoDeParrafos("prod", infoProd);
	parrafos["precio_base"].textContent = `$${infoProd.precio_base}`;

	const ordenParrafos = [
		parrafos["nombre"],
		parrafos["precio_base"],
		parrafos["descripcion"],
	];
	ordenParrafos.forEach((p) => contenedor.appendChild(p));

	const selectorTamaño = crearSelectorTamaño(infoProd.categoria);

	contenedor.appendChild(selectorTamaño);

	const selectorCantidad = crearSelectorCantidad(infoProd.id);
	contenedor.appendChild(selectorCantidad);

	const btnAgregarCarrito = document.createElement("button");
	btnAgregarCarrito.className = "prod-agregar-carrito";
	btnAgregarCarrito.textContent = "Agregar al carrito";

	btnAgregarCarrito.addEventListener("click", (e) => agregarAcarrito(infoProd));

	contenedor.appendChild(btnAgregarCarrito);
	tarjeta.appendChild(contenedor);

	return tarjeta;
}

function crearSelectorCantidad(prodId) {
	const selectorCantidad = document.createElement("div");
	selectorCantidad.className = "prod-selector-cantidad";
	selectorCantidad.setAttribute("prod-id", prodId);

	const querySelectCantidad = `.prod-selector-cantidad[prod-id="${prodId}"]>.prod-cantidad`;

	const botonMenos = document.createElement("button");
	botonMenos.textContent = "-";
	botonMenos.addEventListener("click", (e) => {
		const cantidad = document.querySelector(querySelectCantidad);
		if (cantidad.value > 1) {
			cantidad.value = parseInt(cantidad.value) - 1;
		}
	});

	const cantidad = document.createElement("input");
	cantidad.className = "prod-cantidad";
	cantidad.value = 1;
	cantidad.readOnly = true;

	const botonMas = document.createElement("button");
	botonMas.textContent = "+";
	botonMas.addEventListener("click", (e) => {
		const cantidad = document.querySelector(querySelectCantidad);
		cantidad.value = parseInt(cantidad.value) + 1;
	});

	selectorCantidad.appendChild(botonMenos);
	selectorCantidad.appendChild(cantidad);
	selectorCantidad.appendChild(botonMas);
	return selectorCantidad;
}

function crearSelectorTamaño(categoria) {
	const selector = document.createElement("select");
	selector.className = "prod-select";

	let tamaños = [];
	let cargoExtra = [];
	if (categoria === "Pizzas") {
		tamaños = ["PEQUEÑA", "MEDIANA", "FAMILIAR"];
		cargoExtra = ["0", "100", "150"];
	} else if (categoria === "Bebidas") {
		tamaños = ["250ml", "600ml", "2l"];
		cargoExtra = ["0", "5", "20"];
	} else if (categoria === "Ensaladas") {
		tamaños = ["250g", "380g"];
		cargoExtra = ["0", "20"];
	} else {
		tamaños = ["INDIVIDUAL"];
		cargoExtra = ["0"];
	}

	let i = 0;
	tamaños.forEach((opcion) => {
		const opt = document.createElement("option");
		opt.value = opcion;
		opt.setAttribute("extra", cargoExtra[i]);
		opt.textContent = `${capitalizar(opcion)} +$${cargoExtra[i]}`;
		selector.appendChild(opt);
		i++;
	});

	return selector;
}

function crearTarjetaCarrito(datos) {
	const tarjeta = document.createElement("div");
	tarjeta.className = "carrito-tarjeta";
	tarjeta.setAttribute("data-id", datos.id);
	const img = document.createElement("img");
	img.className = "carrito-img";
	img.src = datos.imagen;
	const parrafos = crearObjetoDeParrafos("carrito-tarjeta", datos);
	parrafos["cantidad"].textContent = "x" + parrafos["cantidad"].textContent;
	parrafos["subtotal"].textContent = "$" + parrafos["subtotal"].textContent;
	const ordenElementos = [
		img,
		parrafos["nombre"],
		parrafos["tamaño"],
		parrafos["cantidad"],
		parrafos["subtotal"],
	];
	ordenElementos.forEach((el) => tarjeta.appendChild(el));
	return tarjeta;
}

function crearContenedorPedido(datos) {
	const datosPedido = datos.datosPedido;
	const contenedor = document.createElement("div");
	contenedor.setAttribute("data-id", datosPedido.id);
	contenedor.className = "pedido-contenedor";

	const contenedorArriba = document.createElement("div");
	contenedorArriba.className = "pedido-arriba";

	const total = document.createElement("p");
	total.className = "pedido-total";
	total.textContent = "Total: $" + datosPedido.total;

	const envio = document.createElement("p");
	envio.className = "pedido-envio";
	envio.textContent = "Envio: $" + globales.COSTO_ENVIO;

	const tituloPedido = document.createElement("p");
	tituloPedido.className = "pedido-titulo";
	tituloPedido.textContent = "Pedido No. " + datosPedido.id;

	const nombreCliente = document.createElement("p");
	nombreCliente.className = "pedido-nombre-cliente";
	nombreCliente.textContent = "Cliente: " + datosPedido.nombre;

	const direccion = document.createElement("p");
	direccion.className = "pedido-direccion";
	direccion.textContent = "Direccion: " + datosPedido.direccion;

	const fecha = document.createElement("p");
	fecha.className = "pedido-fecha";
	fecha.textContent = formatearFecha(datosPedido.fecha);

	const estado = document.createElement("p");
	estado.className = "pedido-estado";
	estado.textContent =
		datosPedido.estado === "EN_PROCESO" ? "En proceso" : "Entregado";

	const productos = document.createElement("div");
	productos.className = "pedido-productos";
	datos["productos"].forEach((prod) => {
		const prodContainer = document.createElement("div");
		prodContainer.className = "pedido-prod";

		const propiedades = ["nombre", "cantidad", "subtotal", "tamaño"];
		propiedades.forEach((prop) => {
			const p = document.createElement("p");
			p.className = `pedido-prod-${prop}`;
			if (prop === "cantidad") {
				p.textContent = "x" + prod[prop];
			} else if (prop === "subtotal") {
				p.textContent = "$" + prod[prop];
			} else {
				p.textContent = prod[prop];
			}
			prodContainer.appendChild(p);
		});

		productos.appendChild(prodContainer);
	});

	contenedorArriba.appendChild(tituloPedido);
	contenedorArriba.appendChild(estado);
	contenedor.appendChild(contenedorArriba);
	contenedor.appendChild(fecha);
	contenedor.appendChild(nombreCliente);
	contenedor.appendChild(direccion);
	contenedor.appendChild(productos);
	contenedor.appendChild(envio);
	contenedor.appendChild(total);

	return contenedor;
}

export default {
	crearTarjetaProducto,
	crearTarjetaCarrito,
	crearContenedorPedido,
};

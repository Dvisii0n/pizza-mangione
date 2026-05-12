import componentes from "./componentes.js";
import { obtenerPedidos } from "./funcionesPedidos.js";

(async function initPedidos() {
	const cargando = document.querySelector(".cargando-pedidos");
	const pedidos = await obtenerPedidos();
	cargando.style.display = "none";
	console.log(pedidos);
	const pedidosContainer = document.querySelector(".pedidos");
	pedidos.forEach((pedido) => {
		pedidosContainer.appendChild(componentes.crearContenedorPedido(pedido));
	});
})();

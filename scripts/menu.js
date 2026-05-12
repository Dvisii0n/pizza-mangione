import { realizarPedido, obtenerProductos } from "./funciones.js";
import componentes from "./componentes.js";
import globales from "./globales.js";

(async function initMenu() {
	localStorage.setItem("carrito", "[]");

	const menuCarrito = document.querySelector(".menuCarrito");
	menuCarrito.classList.add("mostrar");

	document.querySelector(".carritoContainer").addEventListener("click", (e) => {
		menuCarrito.classList.contains("mostrar")
			? menuCarrito.classList.remove("mostrar")
			: menuCarrito.classList.add("mostrar");
	});

	document.addEventListener("keydown", (e) => {
		if (e.key === "Escape") {
			e.preventDefault();
		}
	});

	const cargando = document.querySelector(".cargando");
	const cargandoModal = document.querySelector(".cargando-modal");

	document.querySelector(".carrito-envio.cantidad").textContent =
		"$" + globales.COSTO_ENVIO;

	document
		.querySelector(".carrito-realizar-pedido")
		.addEventListener("click", async (e) => {
			if (confirm("Realizar pedido?")) {
				cargandoModal.showModal();
				await realizarPedido();
				alert("Pedido guardado");
				cargandoModal.close();

				const carritoPedido = document.querySelector(".carrito-pedido");

				while (carritoPedido.childNodes) {
					if (carritoPedido.firstChild) {
						carritoPedido.removeChild(carritoPedido.firstChild);
					} else {
						break;
					}
				}

				localStorage.setItem("carrito", "[]");
			}
		});

	const productos = await obtenerProductos();
	cargando.style.display = "none";
	productos.forEach((infoProd) => {
		const tarjeta = componentes.crearTarjetaProducto(infoProd);
		document.querySelector(".menu").appendChild(tarjeta);
	});
})();

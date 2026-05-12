import globales from "./globales.js";
// import componentes from "./componentes.js";

async function obtenerPedidos() {
	try {
		const response = await fetch(`${globales.BASE_URL}/pedidos.php`);
		const pedidos = await response.json();
		return pedidos;
	} catch (error) {
		throw error;
	}
}

export { obtenerPedidos };

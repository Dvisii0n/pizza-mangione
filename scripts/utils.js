export function crearObjetoDeParrafos(prefijoClase, info) {
	const parrafos = {};
	Object.keys(info).forEach((campo) => {
		const parrafo = document.createElement("p");
		parrafo.className = `${prefijoClase}-${campo}`;
		parrafo.textContent = info[campo];
		parrafos[campo] = parrafo;
	});

	return parrafos;
}

export function capitalizar(texto) {
	return `${texto.charAt(0).toUpperCase()}${texto.slice(1).toLowerCase()}`;
}

export function obtenerSubtotalCarrito(carrito) {
	return carrito.reduce((acc, curr) => acc + curr.subtotal, 0);
}

export function formatearFecha(fecha) {
	return new Date(fecha).toLocaleString();
}

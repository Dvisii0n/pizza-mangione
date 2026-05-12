export const productosFake = [
	{
		id: "3",
		nombre: "Pizza Margherita",
		precio_base: "129.00",
		imagen: "assets/imagenes/placeholder.jpg",
		categoria: "Pizzas",
		descripcion: "Salsa de tomate, mozzarella fresca y albahaca",
	},
	{
		id: "4",
		nombre: "Pizza Pepperoni",
		precio_base: "149.00",
		imagen: "assets/imagenes/placeholder.jpg",
		categoria: "Pizzas",
		descripcion: "Salsa de tomate, mozzarella y rodajas de pepperoni",
	},
	{
		id: "5",
		nombre: "Ensalada César",
		precio_base: "79.00",
		imagen: "assets/imagenes/placeholder.jpg",
		categoria: "Ensaladas",
		descripcion: "Lechuga romana, crutones, parmesano y aderezo César",
	},
	{
		id: "6",
		nombre: "Refresco 600ml",
		precio_base: "35.00",
		imagen: "assets/imagenes/placeholder.jpg",
		categoria: "Bebidas",
		descripcion: "Refresco de lata de 600ml, variedad a elegir",
	},
	{
		id: "7",
		nombre: "Pan de Ajo",
		precio_base: "59.00",
		imagen: "assets/imagenes/placeholder.jpg",
		categoria: "Entradas",
		descripcion: "Pan artesanal horneado con mantequilla de ajo y perejil",
	},
];

export const pedidoFake = {
	id_cliente: "1",
	total: "200",
	estado: "EN_PROCESO",
	carrito: [
		{ id: "1", cantidad: "10", subtotal: "100", tamaño: "MEDIANA" },
		{ id: "2", cantidad: "5", subtotal: "100", tamaño: "FAMILIAR" },
	],
};

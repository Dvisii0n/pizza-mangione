<?php
include 'db.php';
include 'utils.php';

manejarCORS();

$resultado = $conn->query('SELECT pedidos.id, fecha, total, estado, clientes.id AS id_cliente, nombre, celular, direccion FROM pedidos JOIN clientes ON pedidos.id_cliente = clientes.id ORDER BY fecha DESC');

$pedidos = [];
while ($pedido = $resultado->fetch_assoc()) {
    $id_pedido = $pedido['id'];
    $pedidos[$id_pedido] = ['datosPedido' => $pedido, 'productos' => []];
}

$resultadoDetalles = $conn->query('SELECT id_pedido, productos.nombre AS nombre, cantidad, subtotal, tamaño FROM detalle_pedidos JOIN productos ON id_producto = productos.id');
while ($detalle = $resultadoDetalles->fetch_assoc()) {
    $id_pedido_detalle = $detalle['id_pedido'];
    $pedidos[$id_pedido_detalle]['productos'][] = $detalle;
}
;


$datos = [];
foreach ($pedidos as $llave => $datosPedido) {
    $datos[] = $datosPedido;
}

echo json_encode($datos);


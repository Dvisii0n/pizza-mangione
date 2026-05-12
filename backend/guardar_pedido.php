<?php
include 'db.php';

include 'utils.php';
manejarCORS();

$requestBody = file_get_contents('php://input');

$datos = json_decode($requestBody, true);

$conn->begin_transaction();

try {
    $id_cliente = (int) $datos["id_cliente"];
    $total = (float) $datos["total"];
    $estado = (string) $datos["estado"];

    $stmtCrearPedido = $conn->prepare('INSERT INTO pedidos (id_cliente, total, estado) VALUES (?,?,?)');
    $stmtCrearPedido->bind_param('ids', $id_cliente, $total, $estado);
    $stmtCrearPedido->execute();

    $resultado = $conn->query('SELECT LAST_INSERT_ID() AS id_ultimo_pedido');
    $idUltimoPedido = (int) $resultado->fetch_column();
    $carrito = $datos["carrito"];

    foreach ($carrito as $prod) {
        $idProducto = (int) $prod["id"];
        $cantidad = (int) $prod["cantidad"];
        $subtotal = (float) $prod["subtotal"];
        $tamaño = (string) $prod["tamaño"];

        $stmtCrearDetalle = $conn->prepare('INSERT INTO detalle_pedidos (id_pedido, id_producto, cantidad, subtotal, tamaño) VALUES (?,?,?,?,?)');
        $stmtCrearDetalle->bind_param('iiids', $idUltimoPedido, $idProducto, $cantidad, $subtotal, $tamaño);
        $stmtCrearDetalle->execute();
    }
    $conn->commit();
} catch (mysqli_sql_exception $excepcion) {
    echo $excepcion->getMessage();
    $conn->rollback();
}





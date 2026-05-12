<?php
include 'db.php';

include 'utils.php';

manejarCORS();

$resultado = $conn->query('SELECT * FROM productos');

$productos = [];
while ($fila = $resultado->fetch_assoc()) {
    $productos[] = $fila;
}
;

echo json_encode($productos);
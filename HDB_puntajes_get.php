<?php
header('Content-Type: application/json; charset=utf-8');

$file = __DIR__ . '/db/HDB_puntajes.json';
if (!file_exists($file)) {
    echo json_encode([]);
    exit;
}

$txt = file_get_contents($file);
$list = json_decode($txt, true);
if (!is_array($list)) $list = [];

// Devolver top 10
$top = array_slice($list, 0, 10);
echo json_encode($top);


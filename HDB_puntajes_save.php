<?php
// HDB_puntajes_save.php
header('Content-Type: application/json; charset=utf-8');

$raw = file_get_contents('php://input');
$data = json_decode($raw, true);
if (!$data) {
    $data = $_POST;
}

$name = isset($data['name']) ? trim($data['name']) : 'Anónimo';
$score = isset($data['score']) ? intval($data['score']) : 0;
$category = isset($data['category']) ? trim($data['category']) : '';
$difficulty = isset($data['difficulty']) ? trim($data['difficulty']) : '';

$dbDir = __DIR__ . '/db';
if (!is_dir($dbDir)) mkdir($dbDir, 0755, true);
$file = $dbDir . '/HDB_puntajes.json';

$entry = [
    'name' => mb_substr($name, 0, 100),
    'score' => $score,
    'category' => mb_substr($category, 0, 50),
    'difficulty' => mb_substr($difficulty, 0, 50),
    'created_at' => date('Y-m-d H:i:s')
];

// Leer lista existente
$list = [];
if (file_exists($file)) {
    $txt = file_get_contents($file);
    $list = json_decode($txt, true);
    if (!is_array($list)) $list = [];
}

// Agregar y ordenar
$list[] = $entry;
usort($list, function($a, $b) { return $b['score'] <=> $a['score']; });

// Guardar (con bloqueo)
$fp = fopen($file, 'c+');
if ($fp === false) {
    http_response_code(500);
    echo json_encode(['success' => false, 'error' => 'No se pudo abrir archivo de datos']);
    exit;
}
if (flock($fp, LOCK_EX)) {
    ftruncate($fp, 0);
    rewind($fp);
    fwrite($fp, json_encode($list, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE));
    fflush($fp);
    flock($fp, LOCK_UN);
    fclose($fp);
    echo json_encode(['success' => true]);
} else {
    fclose($fp);
    http_response_code(500);
    echo json_encode(['success' => false, 'error' => 'No se pudo bloquear archivo']);
}

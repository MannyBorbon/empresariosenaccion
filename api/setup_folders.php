<?php
/**
 * Script para crear la estructura de carpetas de assets
 * Ejecutar una sola vez al configurar el servidor
 */

header("Content-Type: application/json; charset=UTF-8");

$basePath = '../assets/';

$folders = [
    'miembros',
    'eventos',
    'noticias',
    'anuncios',
    'recursos',
    'recursos/documentos',
    'recursos/imagenes',
    'recursos/videos',
    'empresas',
    'toolbox',
    'toolbox/servicios',
    'general',
];

$created = [];
$errors = [];

foreach ($folders as $folder) {
    $fullPath = $basePath . $folder;
    if (!file_exists($fullPath)) {
        if (mkdir($fullPath, 0755, true)) {
            $created[] = $folder;
        } else {
            $errors[] = $folder;
        }
    }
}

// Create .htaccess to protect directory listing but allow file access
$htaccessContent = "Options -Indexes\n";
$htaccessPath = $basePath . '.htaccess';
if (!file_exists($htaccessPath)) {
    file_put_contents($htaccessPath, $htaccessContent);
}

echo json_encode([
    "success" => count($errors) === 0,
    "message" => "Estructura de carpetas configurada",
    "created" => $created,
    "errors" => $errors,
    "note" => "Elimina este archivo después de ejecutarlo"
]);
?>

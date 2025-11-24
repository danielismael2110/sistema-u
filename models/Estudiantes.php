<?php
require_once './config.php';
class Estudiantes {
    public static function getAll() {
        global $pdo;
        return $pdo->query("SELECT * FROM estudiantes ORDER BY nombre")->fetchAll(PDO::FETCH_ASSOC);
    }
    public static function getById($id) {
        global $pdo;
        $stmt = $pdo->prepare("SELECT * FROM estudiantes WHERE id = ?");
        $stmt->execute([$id]);
        return $stmt->fetch(PDO::FETCH_ASSOC);
    }
    public static function exists($id) {
        global $pdo;
        $stmt = $pdo->prepare("SELECT COUNT(*) FROM estudiantes WHERE id = ?");
        $stmt->execute([$id]);
        return $stmt->fetchColumn() > 0;
    }
}
?>

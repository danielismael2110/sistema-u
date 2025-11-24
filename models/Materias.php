<?php
require_once './config.php';
class Materias {
    public static function getAll() {
        global $pdo;
        return $pdo->query("SELECT * FROM materias ORDER BY nombre")->fetchAll(PDO::FETCH_ASSOC);
    }
    public static function getById($id) {
        global $pdo;
        $stmt = $pdo->prepare("SELECT * FROM materias WHERE id = ?");
        $stmt->execute([$id]);
        return $stmt->fetch(PDO::FETCH_ASSOC);
    }
    public static function exists($id) {
        global $pdo;
        $stmt = $pdo->prepare("SELECT COUNT(*) FROM materias WHERE id = ?");
        $stmt->execute([$id]);
        return $stmt->fetchColumn() > 0;
    }
}
?>

<?php
require_once './config.php';
require_once 'Estudiantes.php';
require_once 'Materias.php';

class Notas {
    public static function create($estudiante_id, $materia_id, $nota) {
        global $pdo;
        if ($nota < 0 || $nota > 100) throw new Exception("La nota debe estar entre 0 y 100");
        if (!Estudiantes::exists($estudiante_id)) throw new Exception("Estudiante no existe");
        if (!Materias::exists($materia_id)) throw new Exception("Materia no existe");
        $stmt = $pdo->prepare("INSERT INTO notas (estudiante_id, materia_id, nota) VALUES (?, ?, ?)");
        return $stmt->execute([$estudiante_id, $materia_id, $nota]);
    }

    public static function getByEstudiante($estudiante_id) {
        global $pdo;
        $stmt = $pdo->prepare("SELECT n.*, m.nombre as materia_nombre FROM notas n JOIN materias m ON n.materia_id=m.id WHERE n.estudiante_id=? ORDER BY m.nombre");
        $stmt->execute([$estudiante_id]);
        $notas = $stmt->fetchAll(PDO::FETCH_ASSOC);
        $promedio = count($notas) ? array_sum(array_column($notas,'nota'))/count($notas) : 0;
        return ['estudiante'=>Estudiantes::getById($estudiante_id),'notas'=>$notas,'promedio'=>round($promedio,2)];
    }

    public static function studentHasSubject($estudiante_id,$materia_id){
        global $pdo;
        $stmt = $pdo->prepare("SELECT COUNT(*) FROM notas WHERE estudiante_id=? AND materia_id=?");
        $stmt->execute([$estudiante_id,$materia_id]);
        return $stmt->fetchColumn() > 0;
    }
}
?>

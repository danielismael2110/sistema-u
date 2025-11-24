<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');
if ($_SERVER['REQUEST_METHOD']==='OPTIONS') exit(0);

require_once 'config.php';
require_once 'models/Estudiantes.php';
require_once 'models/Materias.php';
require_once 'models/Notas.php';

$endpoint = $_GET['endpoint'] ?? '';

try {
    switch($endpoint){
        case 'estudiantes':
            if($_SERVER['REQUEST_METHOD']==='GET') echo json_encode(['success'=>true,'data'=>Estudiantes::getAll()]);
            else {http_response_code(405); echo json_encode(['error'=>'Método no permitido']);}
            break;
        case 'materias':
            if($_SERVER['REQUEST_METHOD']==='GET') echo json_encode(['success'=>true,'data'=>Materias::getAll()]);
            else {http_response_code(405); echo json_encode(['error'=>'Método no permitido']);}
            break;
        case 'notas':
            if($_SERVER['REQUEST_METHOD']==='POST'){
                $input = json_decode(file_get_contents('php://input'),true);
                if(!isset($input['estudiante_id'])||!isset($input['materia_id'])||!isset($input['nota'])) {http_response_code(400); echo json_encode(['error'=>'Datos incompletos']); break;}
                $result = Notas::create($input['estudiante_id'],$input['materia_id'],$input['nota']);
                echo json_encode(['success'=>true,'message'=>'Nota registrada correctamente']);
            } else {http_response_code(405); echo json_encode(['error'=>'Método no permitido']);}
            break;
        default:
            if(isset($_GET['notas_estudiante'])){
                if($_SERVER['REQUEST_METHOD']==='GET'){
                    $data = Notas::getByEstudiante($_GET['notas_estudiante']);
                    echo json_encode(['success'=>true,'data'=>$data]);
                } else {http_response_code(405); echo json_encode(['error'=>'Método no permitido']);}
            } else {http_response_code(404); echo json_encode(['error'=>'Endpoint no encontrado']);}
    }
} catch(Exception $e) {http_response_code(400); echo json_encode(['error'=>$e->getMessage()]);}
?>

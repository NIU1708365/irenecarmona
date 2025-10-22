<?php
//completa
include_once __DIR__ . "/../models/connectaBD.php";   //de modelo a controladors
include_once __DIR__ . "/../models/consultaGraus.php";
$con = connectaBD();

//if (isset($_REQUEST['grau'])) { $grau = $_REQUEST['grai']; } else { $grau = 1; }

$grau = $_REQUEST['grau'] ?? 1;
$rows_mencions = consultaMencions($con, $grau);
pg_close($con);

include_once __DIR__ . "/../vistes/opcionsMencions.php"; //ha de ser després de tenir $rows_mencions settejat

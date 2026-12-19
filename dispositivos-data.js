/* Datos de la «Guía de dispositivos respiratorios» (Paco Arroyo).
   Contenido tomado literalmente de la presentación "TEMA 6" (Unidad de Cuidados Intensivos del HUVM).
   Lo usan dispositivos-respiratorios.html y el buscador de la portada (index.html). */
(function(){
const HUM_TXT=["Cámara de humidificación.","Cable de temperatura que conecta las 2 puntas (proximal y distal) en la rama inspiratoria.","Alambre calefactor que conecta al circuito del paciente en rama inspiratoria. Tiene clavija de 2 ORIFICOS y 3 ORIFICIOS."];
const HUM=[
 {img:"s11",t:"Humidificación activa: conectores, sensores y cables",text:HUM_TXT},
];
const S=[
{id:"capno",t:"Capnografía",dev:[
 {id:"capno-gen",t:"Generalidades",steps:[{img:"s04",t:"Capnógrafo",text:["Funcionamiento del Capnógrafo","Mide el dióxido de carbono exhalado (EtCO2), ofreciendo un valor numérico y una onda gráfica.","Complementa la pulsioximetría al analizar la ventilación del paciente de forma directa y continua.","Importancia en la Evaluación Respiratoria","Proporciona una evaluación precisa y fiable de la calidad de la función respiratoria en tiempo real.","Es crucial para analizar la ventilación del paciente, independientemente de si está intubado o no."]}]},
 {id:"capno-int",t:"Paciente intubado",steps:[
  {img:"s05",t:"Capnógrafo para monitorización Paciente Intubado",text:["Existen diferentes formas de conectar esta monitorización:","Monitor Independiente","Monitor de CO2 MEDTRONIC Capnostream 35","Se conecta una línea de muestreo de CO2 al circuito del respirador."]},
  {img:"s06",t:"Módulo del Monitor de Cabecera",text:["Monitor de cabecera (a), módulo (b),que se ensambla en monitor de cabecera (a), línea de muestreo De CO2 (d). Adaptador línea del respirador (e) y trampa de agua (c). Ésta última para proteger al equipo."]}]},
 {id:"capno-no",t:"Paciente no intubado",steps:[{img:"s07",t:"Capnógrafo para monitorización Paciente No Intubado",text:["Conexión No Invasiva","Para pacientes no intubados con respiración espontánea.","Se emplean gafas nasales especiales para capnografía.","Permite monitorizar el EtCO2 y administrar oxígeno suplementario simultáneamente.","Gafas nasales de Capnografía (a), permiten la monitorización del dióxido de carbono exhalado en pacientes no intubados al tiempo que permite administrar oxígeno suplementario (b) si el paciente lo precisara. Conectada desde el paciente al Monitor de Capnografía (c)."]}]}
]},
{id:"onaf",t:"ONAF",dev:[
 {id:"onaf-airvo",t:"Airvo",steps:[{img:"s09",t:"ONAF Airvo",mat:["AIRVO","TUBULADURA CON CÁMARA HUMIDIFICADORA","GAFAS ONAF","AGUA","ALARGADERA"]}]},
 {id:"onaf-servo",t:"Servo-Air",steps:[
  {img:"s10",t:"ONAF con Servo-Air",mat:["SERVO-AIR","BASE HUMIFICADORA","TUBULADURA","GAFAS ONAF","AGUA","FILTRO"],key:["EN ONAF DESCONECTAR RAMA BLANCA.","CONECTAR SONDA TEMPERATURA.","CONECTAR CABLE CALEFACTOR. (SÓLO CLAVIJA DE 3 ORIFICIOS)","Cables adaptadores para las bases humidificadoras. “OJO NO TIRAR”"]},
  {img:"s11",t:"Humidificación activa: conectores, sensores y cables",text:HUM_TXT},
  {img:"s12",t:"Humidificación activa: una sola rama, conexión"}]},
 {id:"onaf-vmi",t:"Aparatos de VMI",steps:[
  {img:"s13",t:"ONAF con aparatos de VMI",mat:["BASE HUMIFICADORA","2 OPCIONES DE TUBULADURAS","GAFAS ONAF","AGUA"],key:["ONAF: DESCONECTAR RAMA BLANCA.","CONECTAR SONDA DE TEMPERATURA.","CONECTAR CABLE CALEFACTOR. (SÓLO CLAVIJA DE 3 ORIFICIOS)","Cables adaptadores para las bases humidificadoras. “OJO NO TIRAR”"]},
  {img:"s11",t:"Humidificación activa: conectores, sensores y cables",text:HUM_TXT},
  {img:"s15",t:"Humidificación activa: una sola rama, conexión"}]}
]},
{id:"vmni-sin",t:"VMNI sin humidificación activa",dev:[
 {id:"vs-carina",t:"Carina",steps:[{img:"s17",t:"VMNI sin humidificación activa · Carina",mat:["DRAGÜER CARINA","TUBULADURA CON VÁLVULA ESPIRATORIA Y FILTRO ANTIBACTERIANO","MASCARILLA VÁLVULA ANTIASFIXIA Y HUMIDIFICADOR PASIVO","GUSANO"]}]},
 {id:"vs-servo",t:"Servo-air",steps:[{img:"s18",t:"VMNI sin humidificación activa · Servo-air"}]},
 {id:"vs-trilogy",t:"Trilogy",steps:[{img:"s19",t:"VMNI sin humidificación activa · Trilogy",mat:["TRILOGY EV 300","TUBULADURA CON VÁLVULA ESPIRATORIA Y FILTRO ANTIBACTERIANO","MASCARILLA CON VÁLVULA ANTIASFIXIA Y HUMIDIFICADOR PASIVO"]}]}
]},
{id:"vmni-con",t:"VMNI con humidificación activa",dev:[
 {id:"vc-carina",t:"Carina",steps:[
  {img:"s21",t:"VMNI con humidificación activa · Carina",mat:["BASE HUMIFICADORA","TUBULADURA","MASCARILLAS / VÁLVULA ANTI-ASFIXIA","AGUA","FILTRO"],key:["CONECTAR SONDA DE TEMPERATURA.","CONECTAR CABLE DE CALEFACTOR. (SÓLO CLAVIJA DE 3 ORIFICIOS)","Cables adaptadores para las bases humidificadoras. “OJO NO TIRAR”"]},
  {img:"s11",t:"Humidificación activa: conectores, sensores y cables",text:HUM_TXT},
  {img:"s12",t:"Humidificación activa: una sola rama, conexión"}]},
 {id:"vc-servo",t:"Servo-air",steps:[
  {img:"s24",t:"VMNI con humidificación activa · Servo-air",mat:["BASE HUMIFICADORA","TUBULADURAS","MASCARILLAS SIN VÁLVULA ANTIASFIXIA","AGUA","FILTRO","BIPAP"],key:["BIPAP: CONECTAR 2 RAMAS.","CONECTAR SONDA TEMPERATURA.","Cables adaptadores para las bases humidificadoras. “OJO NO TIRAR”"]},
  {img:"s25",t:"Humidificación activa: conectores, sensores y cables",text:HUM_TXT},
  {img:"s26",t:"Humidificación activa: doble rama, conexión"}]},
 {id:"vc-vmi",t:"Con aparato de VMI",steps:[
  {img:"s27",t:"VMNI con aparato de VMI · con humidificación activa",mat:["BASE HUMIFICADORA","DOS OPCIONES DE TUBULADURAS","MASCARILLAS SIN VÁLVULA ANTIASFIXIA","AGUA","FILTRO","BIPAP"],key:["BIPAP: CONECTAR 2 RAMAS.","CONECTAR SONDA TEMPERATURA.","Cables adaptadores para las bases humidificadoras. “OJO NO TIRAR”"]},
  {img:"s28",t:"Humidificación activa: conectores, sensores y cables",text:HUM_TXT},
  {img:"s26",t:"Humidificación activa: doble rama, conexión"}]}
]},
{id:"vmi",t:"VMI",dev:[
 {id:"vmi-sin",t:"Sin humidificación activa",steps:[{img:"s31",t:"VMI sin humidificación activa",mat:["TET","FILTRO ANTIBACTERIANO"]}]},
 {id:"vmi-con",t:"Con humidificación activa",steps:[
  {img:"s32",t:"VMI con humidificación activa",mat:["BASE HUMIDIFICADORA","TUBULADURA DOBLE RAMA","TET","AGUA","FILTRO ANTIBACTERIANO"],key:["Cables adaptadores para las bases humidificadoras. “OJO NO TIRAR”"]},
  {img:"s33",t:"Humidificación activa con VMI: conectores, sensores y cables",text:HUM_TXT},
  {img:"s26",t:"Humidificación activa: doble rama, conexión"}]}
]},
{id:"nebu",t:"Nebulizador Aerogen / Aeroneb",dev:[
 {id:"n-gen",t:"Generalidades",steps:[
  {img:"s36",t:"Nebulizador Aerogen/Aeroneb",text:["Dispositivo que permite la administración de fármacos por vía inhalatoria desde pacientes conectado a VMI, VMNI, Oxigenoterapia de alto fliujo o a través de una simple mascarilla.","Administración Ininterrumpida","Administración de fármacos sin desconectar el circuito respiratorio, manteniendo el soporte ventilatorio.","Permite la recarga y administración (intermitente o continua) sin alterar los parámetros de ventilación."]},
  {img:"s37",t:"Componentes clave",text:["Reutilizables: Generador.(a) · Cable del generador.(b) · Pieza en T.(c) · Requiere limpieza y esterilización para su uso posterior.","Desechable: Microbomba de nebulización / Cazoleta de malla vibratoria.(d)"]}]},
 {id:"n-masc",t:"Con mascarilla",steps:[{img:"s38",t:"Con mascarilla"}]},
 {id:"n-onaf",t:"Con ONAF",steps:[
  {img:"s39",t:"Con ONAF"},
  {img:"s40",t:"Con ONAF Airvo",text:["Kit conexión Aerogen Solo para AIRVO (Sistema alto flujo).","Este dispositivo permite el modo de administración (intermitente-30 minutos o continua).","Durante el funcionamiento, no requiere ninguna modificación de los parámetros de ventilación y permite la recarga de medicamentos sin interrumpir el soporte respiratorio."]}]},
 {id:"n-vmni",t:"Ventilación no invasiva",steps:[{img:"s41",t:"Ventilación no invasiva"}]},
 {id:"n-hum",t:"Con humidificación activa/pasiva",steps:[{img:"s42",t:"Con humidificación activa/pasiva"}]},
 {id:"n-care",t:"Carescape y Maquet",steps:[{img:"s43",t:"Aerosolterapia con Carescape y Maquet",text:["Integración con Dispositivos Aerogen","El respirador Carescape incorpora directamente el cable generador(e) esencial para el uso de dispositivos Aerogen, simplificando su conexión y operatividad.","Esta integración asegura la administración continua de medicamentos inhalados, evitando la desconexión del circuito y manteniendo el soporte ventilatorio.","Adaptación para Maquet en VMI y VMNI. Piezas Esenciales","Al respirador Maquet se le puede adaptar el cable del generador del Aeroneb (f).","En este caso, tan sólo se necesita la pieza en T(c) y la micro bomba de nebulización o Cazoleta de malla vibratoria(d)(ver pág anterior).","Nebulizador/Generador · Cable Generador · Pieza en T · MicroBomba / Cazoleta"]}]}
]},
{id:"traslados",t:"Traslados",dev:[
 {id:"t-onaf",t:"ONAF",steps:[{img:"s45",t:"Traslado con ONAF · Respirador de transporte Hersill"}]},
 {id:"t-carina",t:"VMNI Carina",steps:[{img:"s46",t:"Traslado con VMNI Carina",mat:["DRAGÜER CARINA","TUBULADURA CON VÁLVULA ESPIRATORIA Y FILTRO ANTIBACTERIANO","MASCARILLA CON VÁLVULA ANTIASFIXIA Y HUMIDIFICADOR PASIVO","2 BALAS DE OXÍGENO"]}]},
 {id:"t-ve300",t:"VMI Oxylog VE 300",steps:[{img:"s47",t:"Traslado con VMI Oxilog VE 300",mat:["RESPIRADOR OXYLOG VE 300","TUBULADURA SILICONA REUTILIZABLE","TUBULADURA DESECHABLE","FILTRO","MALETÍN TRASLADO"]},{img:"s50",t:"Recuerda: respiradores de traslado"}]},
 {id:"t-3000",t:"VMI Oxylog 3000",steps:[{img:"s48",t:"Respirador Oxylog 3000",mat:["RESPIRADOR OXYLOG 3000","TUBULADURA REUTILIZABLE","TUBULADURA DESECHABLE","FILTRO","MALETÍN TRASLADO"]},{img:"s50",t:"Recuerda: respiradores de traslado"}]},
 {id:"t-hersill",t:"VMI Hersill",steps:[{img:"s49",t:"Traslado con VMI Hersill",mat:["RESPIRADOR HERSILL","TUBULADURA HERSILL (DESECHABLE)","FILTRO","MALETÍN TRASLADO"]},{img:"s50",t:"Recuerda: respiradores de traslado"}]}
]}
];

const IMG={"s24": "assets/dispositivos/s24.jpg", "s46": "assets/dispositivos/s46.jpg", "s45": "assets/dispositivos/s45.jpg", "s17": "assets/dispositivos/s17.jpg", "s41": "assets/dispositivos/s41.jpg", "s33": "assets/dispositivos/s33.jpg", "s40": "assets/dispositivos/s40.jpg", "s38": "assets/dispositivos/s38.jpg", "s37": "assets/dispositivos/s37.jpg", "s49": "assets/dispositivos/s49.jpg", "s05": "assets/dispositivos/s05.jpg", "s31": "assets/dispositivos/s31.jpg", "s42": "assets/dispositivos/s42.jpg", "s50": "assets/dispositivos/s50.jpg", "s26": "assets/dispositivos/s26.jpg", "s48": "assets/dispositivos/s48.jpg", "s12": "assets/dispositivos/s12.jpg", "s19": "assets/dispositivos/s19.jpg", "s18": "assets/dispositivos/s18.jpg", "s43": "assets/dispositivos/s43.jpg", "s06": "assets/dispositivos/s06.jpg", "s27": "assets/dispositivos/s27.jpg", "s39": "assets/dispositivos/s39.jpg", "s15": "assets/dispositivos/s15.jpg", "s25": "assets/dispositivos/s25.jpg", "s13": "assets/dispositivos/s13.jpg", "s21": "assets/dispositivos/s21.jpg", "s28": "assets/dispositivos/s28.jpg", "s47": "assets/dispositivos/s47.jpg", "s04": "assets/dispositivos/s04.jpg", "s36": "assets/dispositivos/s36.jpg", "s10": "assets/dispositivos/s10.jpg", "s32": "assets/dispositivos/s32.jpg", "s07": "assets/dispositivos/s07.jpg", "s34": "assets/dispositivos/s34.jpg", "s11": "assets/dispositivos/s11.jpg", "s09": "assets/dispositivos/s09.jpg"};
window.DISPOSITIVOS={S:S,IMG:IMG};
})();

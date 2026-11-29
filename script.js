"use strict";

const elementos = [
  [1,"H","Hidrógeno","1.008","no-metal","Gas ligero que forma parte del agua.",1,1],
  [2,"He","Helio","4.0026","gas-noble","Gas noble utilizado en globos.",18,1],
  [3,"Li","Litio","6.94","alcalino","Metal ligero utilizado en baterías.",1,2],
  [4,"Be","Berilio","9.0122","alcalinoterreo","Metal ligero y resistente.",2,2],
  [5,"B","Boro","10.81","metaloide","Elemento utilizado en vidrios especiales.",13,2],
  [6,"C","Carbono","12.011","no-metal","Base química de la vida conocida.",14,2],
  [7,"N","Nitrógeno","14.007","no-metal","Gas abundante en la atmósfera.",15,2],
  [8,"O","Oxígeno","15.999","no-metal","Gas esencial para la respiración.",16,2],
  [9,"F","Flúor","18.998","halogeno","Elemento muy reactivo.",17,2],
  [10,"Ne","Neón","20.180","gas-noble","Gas utilizado en anuncios luminosos.",18,2],
  [11,"Na","Sodio","22.990","alcalino","Metal presente en la sal común.",1,3],
  [12,"Mg","Magnesio","24.305","alcalinoterreo","Metal ligero importante en aleaciones.",2,3],
  [13,"Al","Aluminio","26.982","postransicion","Metal ligero utilizado en latas.",13,3],
  [14,"Si","Silicio","28.085","metaloide","Elemento fundamental de los chips.",14,3],
  [15,"P","Fósforo","30.974","no-metal","Elemento importante para los seres vivos.",15,3],
  [16,"S","Azufre","32.06","no-metal","Elemento amarillo presente en minerales.",16,3],
  [17,"Cl","Cloro","35.45","halogeno","Elemento utilizado en desinfección del agua.",17,3],
  [18,"Ar","Argón","39.948","gas-noble","Gas noble presente en el aire.",18,3],
  [19,"K","Potasio","39.098","alcalino","Metal importante para los organismos.",1,4],
  [20,"Ca","Calcio","40.078","alcalinoterreo","Elemento fundamental de huesos y dientes.",2,4],
  [21,"Sc","Escandio","44.956","transicion","Metal utilizado en aleaciones especiales.",3,4],
  [22,"Ti","Titanio","47.867","transicion","Metal fuerte y ligero.",4,4],
  [23,"V","Vanadio","50.942","transicion","Metal utilizado en aleaciones de acero.",5,4],
  [24,"Cr","Cromo","51.996","transicion","Metal brillante y resistente a la corrosión.",6,4],
  [25,"Mn","Manganeso","54.938","transicion","Metal utilizado en la fabricación de acero.",7,4],
  [26,"Fe","Hierro","55.845","transicion","Metal utilizado en construcciones.",8,4],
  [27,"Co","Cobalto","58.933","transicion","Metal utilizado en pigmentos y baterías.",9,4],
  [28,"Ni","Níquel","58.693","transicion","Metal utilizado en aleaciones.",10,4],
  [29,"Cu","Cobre","63.546","transicion","Excelente conductor eléctrico.",11,4],
  [30,"Zn","Zinc","65.38","transicion","Metal utilizado para proteger el acero.",12,4],
  [31,"Ga","Galio","69.723","postransicion","Metal que puede fundirse cerca de temperatura ambiente.",13,4],
  [32,"Ge","Germanio","72.630","metaloide","Elemento utilizado en semiconductores.",14,4],
  [33,"As","Arsénico","74.922","metaloide","Metaloide presente en algunos minerales.",15,4],
  [34,"Se","Selenio","78.971","no-metal","Elemento necesario en pequeñas cantidades.",16,4],
  [35,"Br","Bromo","79.904","halogeno","Elemento líquido a temperatura ambiente.",17,4],
  [36,"Kr","Kriptón","83.798","gas-noble","Gas noble utilizado en iluminación.",18,4],
  [37,"Rb","Rubidio","85.468","alcalino","Metal alcalino muy reactivo.",1,5],
  [38,"Sr","Estroncio","87.62","alcalinoterreo","Elemento que produce color rojo en fuegos artificiales.",2,5],
  [39,"Y","Itrio","88.906","transicion","Metal utilizado en materiales tecnológicos.",3,5],
  [40,"Zr","Circonio","91.224","transicion","Metal resistente a la corrosión.",4,5],
  [41,"Nb","Niobio","92.906","transicion","Metal utilizado en aleaciones especiales.",5,5],
  [42,"Mo","Molibdeno","95.95","transicion","Metal con alto punto de fusión.",6,5],
  [43,"Tc","Tecnecio","[98]","transicion","Elemento radiactivo sin isótopos estables.",7,5],
  [44,"Ru","Rutenio","101.07","transicion","Metal perteneciente al grupo del platino.",8,5],
  [45,"Rh","Rodio","102.91","transicion","Metal precioso utilizado en catalizadores.",9,5],
  [46,"Pd","Paladio","106.42","transicion","Metal utilizado en catalizadores.",10,5],
  [47,"Ag","Plata","107.87","transicion","Metal precioso y excelente conductor.",11,5],
  [48,"Cd","Cadmio","112.41","transicion","Metal utilizado en algunas aplicaciones industriales.",12,5],
  [49,"In","Indio","114.82","postransicion","Metal utilizado en pantallas táctiles.",13,5],
  [50,"Sn","Estaño","118.71","postransicion","Metal utilizado en soldaduras.",14,5],
  [51,"Sb","Antimonio","121.76","metaloide","Metaloide utilizado en aleaciones.",15,5],
  [52,"Te","Telurio","127.60","metaloide","Elemento utilizado en materiales electrónicos.",16,5],
  [53,"I","Yodo","126.90","halogeno","Elemento importante para la tiroides.",17,5],
  [54,"Xe","Xenón","131.29","gas-noble","Gas noble utilizado en lámparas.",18,5],
  [55,"Cs","Cesio","132.91","alcalino","Metal utilizado en relojes atómicos.",1,6],
  [56,"Ba","Bario","137.33","alcalinoterreo","Elemento utilizado en estudios de rayos X.",2,6],
  [57,"La","Lantano","138.91","lantanido","Metal de tierras raras.",3,6],
  [58,"Ce","Cerio","140.12","lantanido","Elemento utilizado en catalizadores.",4,9],
  [59,"Pr","Praseodimio","140.91","lantanido","Metal utilizado en materiales magnéticos.",5,9],
  [60,"Nd","Neodimio","144.24","lantanido","Elemento utilizado en imanes potentes.",6,9],
  [61,"Pm","Prometio","[145]","lantanido","Elemento radiactivo.",7,9],
  [62,"Sm","Samario","150.36","lantanido","Elemento utilizado en imanes especiales.",8,9],
  [63,"Eu","Europio","151.96","lantanido","Elemento utilizado en pantallas.",9,9],
  [64,"Gd","Gadolinio","157.25","lantanido","Elemento utilizado en aplicaciones médicas.",10,9],
  [65,"Tb","Terbio","158.93","lantanido","Elemento utilizado en fósforos luminosos.",11,9],
  [66,"Dy","Disprosio","162.50","lantanido","Elemento utilizado en imanes.",12,9],
  [67,"Ho","Holmio","164.93","lantanido","Elemento con propiedades magnéticas.",13,9],
  [68,"Er","Erbio","167.26","lantanido","Elemento utilizado en fibra óptica.",14,9],
  [69,"Tm","Tulio","168.93","lantanido","Metal de tierras raras.",15,9],
  [70,"Yb","Iterbio","173.05","lantanido","Elemento utilizado en láseres.",16,9],
  [71,"Lu","Lutecio","174.97","lantanido","Último elemento de la serie de lantánidos.",17,9],
  [72,"Hf","Hafnio","178.49","transicion","Metal resistente al calor.",4,6],
  [73,"Ta","Tantalio","180.95","transicion","Metal utilizado en componentes electrónicos.",5,6],
  [74,"W","Wolframio","183.84","transicion","Metal con un punto de fusión muy alto.",6,6],
  [75,"Re","Renio","186.21","transicion","Metal utilizado en aleaciones especiales.",7,6],
  [76,"Os","Osmio","190.23","transicion","Uno de los elementos más densos.",8,6],
  [77,"Ir","Iridio","192.22","transicion","Metal muy resistente a la corrosión.",9,6],
  [78,"Pt","Platino","195.08","transicion","Metal precioso utilizado en catalizadores.",10,6],
  [79,"Au","Oro","196.97","transicion","Metal precioso utilizado en joyería.",11,6],
  [80,"Hg","Mercurio","200.59","transicion","Metal líquido a temperatura ambiente.",12,6],
  [81,"Tl","Talio","204.38","postransicion","Metal perteneciente al grupo del boro.",13,6],
  [82,"Pb","Plomo","207.2","postransicion","Metal pesado utilizado en algunas baterías.",14,6],
  [83,"Bi","Bismuto","208.98","postransicion","Metal utilizado en aleaciones.",15,6],
  [84,"Po","Polonio","[209]","postransicion","Elemento radiactivo.",16,6],
  [85,"At","Astato","[210]","halogeno","Elemento extremadamente raro y radiactivo.",17,6],
  [86,"Rn","Radón","[222]","gas-noble","Gas noble radiactivo.",18,6],
  [87,"Fr","Francio","[223]","alcalino","Elemento extremadamente raro y radiactivo.",1,7],
  [88,"Ra","Radio","[226]","alcalinoterreo","Elemento radiactivo.",2,7],
  [89,"Ac","Actinio","[227]","actinido","Elemento radiactivo.",3,7],
  [90,"Th","Torio","232.04","actinido","Metal radiactivo.",4,10],
  [91,"Pa","Protactinio","231.04","actinido","Elemento radiactivo.",5,10],
  [92,"U","Uranio","238.03","actinido","Elemento radiactivo natural.",6,10],
  [93,"Np","Neptunio","[237]","actinido","Elemento radiactivo.",7,10],
  [94,"Pu","Plutonio","[244]","actinido","Elemento radiactivo.",8,10],
  [95,"Am","Americio","[243]","actinido","Elemento radiactivo.",9,10],
  [96,"Cm","Curio","[247]","actinido","Elemento radiactivo.",10,10],
  [97,"Bk","Berkelio","[247]","actinido","Elemento sintético radiactivo.",11,10],
  [98,"Cf","Californio","[251]","actinido","Elemento sintético radiactivo.",12,10],
  [99,"Es","Einstenio","[252]","actinido","Elemento sintético radiactivo.",13,10],
  [100,"Fm","Fermio","[257]","actinido","Elemento sintético radiactivo.",14,10],
  [101,"Md","Mendelevio","[258]","actinido","Elemento sintético radiactivo.",15,10],
  [102,"No","Nobelio","[259]","actinido","Elemento sintético radiactivo.",16,10],
  [103,"Lr","Lawrencio","[266]","actinido","Elemento sintético radiactivo.",17,10],
  [104,"Rf","Rutherfordio","[267]","transicion","Elemento sintético.",4,7],
  [105,"Db","Dubnio","[268]","transicion","Elemento sintético.",5,7],
  [106,"Sg","Seaborgio","[269]","transicion","Elemento sintético.",6,7],
  [107,"Bh","Bohrio","[270]","transicion","Elemento sintético.",7,7],
  [108,"Hs","Hassio","[277]","transicion","Elemento sintético.",8,7],
  [109,"Mt","Meitnerio","[278]","transicion","Elemento sintético.",9,7],
  [110,"Ds","Darmstadtio","[281]","transicion","Elemento sintético.",10,7],
  [111,"Rg","Roentgenio","[282]","transicion","Elemento sintético.",11,7],
  [112,"Cn","Copernicio","[285]","transicion","Elemento sintético.",12,7],
  [113,"Nh","Nihonio","[286]","postransicion","Elemento sintético.",13,7],
  [114,"Fl","Flerovio","[289]","postransicion","Elemento sintético.",14,7],
  [115,"Mc","Moscovio","[290]","postransicion","Elemento sintético.",15,7],
  [116,"Lv","Livermorio","[293]","postransicion","Elemento sintético.",16,7],
  [117,"Ts","Teneso","[294]","halogeno","Elemento sintético.",17,7],
  [118,"Og","Oganesón","[294]","gas-noble","Elemento sintético.",18,7]
];

const tabla = document.getElementById("tabla");
const buscador = document.getElementById("buscador");
const limpiarBusqueda = document.getElementById("limpiarBusqueda");
const sonidoBtn = document.getElementById("sonidoBtn");
const contadorElementos = document.getElementById("contadorElementos");
const totalVisibles = document.getElementById("totalVisibles");
const modal = document.getElementById("modal");
const cerrarModal = document.getElementById("cerrarModal");

const infoSimbolo = document.getElementById("infoSimbolo");
const infoNombre = document.getElementById("infoNombre");
const infoNumero = document.getElementById("infoNumero");
const infoMasa = document.getElementById("infoMasa");
const infoDescripcion = document.getElementById("infoDescripcion");

let sonidoActivo = true;
let filtroActual = "todos";
let ultimoElementoEnfocado = null;

const nombresFamilias = {
  alcalino: "Metal alcalino",
  alcalinoterreo: "Metal alcalinotérreo",
  transicion: "Metal de transición",
  postransicion: "Metal postransición",
  metaloide: "Metaloide",
  "no-metal": "No metal",
  halogeno: "Halógeno",
  "gas-noble": "Gas noble",
  lantanido: "Lantánido",
  actinido: "Actínido"
};

function crearTabla() {
  const fragmento = document.createDocumentFragment();

  elementos.forEach((elemento, indice) => {
    const [numero, simbolo, nombre, masa, categoria, descripcion, columna, fila] = elemento;

    const tarjeta = document.createElement("button");
    tarjeta.type = "button";
    tarjeta.className = `elemento ${categoria}`;
    tarjeta.style.gridColumn = String(columna);
    tarjeta.style.gridRow = String(fila);
    tarjeta.style.animationDelay = `${Math.min(indice * 9, 900)}ms`;
    tarjeta.dataset.busqueda = `${numero} ${simbolo} ${nombre}`.toLocaleLowerCase("es");
    tarjeta.setAttribute("aria-label", `${nombre}, número atómico ${numero}`);

    const numeroSpan = document.createElement("span");
    numeroSpan.className = "numero";
    numeroSpan.textContent = numero;

    const simboloSpan = document.createElement("span");
    simboloSpan.className = "simbolo";
    simboloSpan.textContent = simbolo;

    const nombreSpan = document.createElement("span");
    nombreSpan.className = "nombre";
    nombreSpan.textContent = nombre;

    tarjeta.append(numeroSpan, simboloSpan, nombreSpan);
    tarjeta.addEventListener("click", () => seleccionarElemento(elemento, tarjeta));
    fragmento.appendChild(tarjeta);
  });

  tabla.appendChild(fragmento);
  actualizarContadores(elementos.length);
}

function seleccionarElemento(elemento, tarjeta) {
  const [numero, simbolo, nombre, masa, categoria, descripcion] = elemento;
  ultimoElementoEnfocado = tarjeta || document.activeElement;

  infoSimbolo.textContent = simbolo;
  infoNombre.textContent = nombre;
  infoNumero.textContent = `Número atómico: ${numero}`;
  infoMasa.textContent = `Masa atómica: ${masa}`;
  infoDescripcion.textContent = descripcion;

  document.getElementById("modalNumero").textContent = String(numero).padStart(3, "0");
  document.getElementById("modalSimbolo").textContent = simbolo;
  document.getElementById("modalNombre").textContent = nombre;
  document.getElementById("modalAtomicNumber").textContent = `Número atómico: ${numero}`;
  document.getElementById("modalMasa").textContent = `Masa atómica: ${masa}`;
  document.getElementById("modalFamilia").textContent = `Familia química: ${nombresFamilias[categoria] || categoria}`;
  document.getElementById("modalDescripcion").textContent = `Descripción: ${descripcion}`;

  modal.classList.add("activo");
  modal.setAttribute("aria-hidden", "false");
  cerrarModal.focus();

  if (sonidoActivo) reproducirSonido();
}

function cerrarVentana() {
  modal.classList.remove("activo");
  modal.setAttribute("aria-hidden", "true");
  if (ultimoElementoEnfocado && typeof ultimoElementoEnfocado.focus === "function") {
    ultimoElementoEnfocado.focus();
  }
}

function reproducirSonido() {
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) return;

  try {
    const audio = new AudioContextClass();
    const oscilador = audio.createOscillator();
    const volumen = audio.createGain();

    oscilador.type = "sine";
    oscilador.frequency.setValueAtTime(660, audio.currentTime);
    oscilador.frequency.exponentialRampToValueAtTime(880, audio.currentTime + 0.09);

    volumen.gain.setValueAtTime(0.055, audio.currentTime);
    volumen.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + 0.18);

    oscilador.connect(volumen);
    volumen.connect(audio.destination);
    oscilador.start();
    oscilador.stop(audio.currentTime + 0.18);
    oscilador.onended = () => audio.close();
  } catch (error) {
    console.warn("No se pudo reproducir el sonido:", error);
  }
}

function aplicarFiltros() {
  const texto = buscador.value.trim().toLocaleLowerCase("es");
  let cantidad = 0;

  document.querySelectorAll(".elemento").forEach(tarjeta => {
    const coincideTexto = tarjeta.dataset.busqueda.includes(texto);
    const coincideFamilia = filtroActual === "todos" || tarjeta.classList.contains(filtroActual);
    const visible = coincideTexto && coincideFamilia;

    tarjeta.classList.toggle("no-coincide", !coincideTexto);
    tarjeta.classList.toggle("fuera-filtro", !coincideFamilia);

    if (visible) cantidad++;
  });

  actualizarContadores(cantidad);
}

function actualizarContadores(cantidad) {
  contadorElementos.textContent = `${cantidad} de ${elementos.length} elementos`;
  totalVisibles.textContent = cantidad;
}

document.querySelectorAll(".filtro").forEach(boton => {
  boton.addEventListener("click", () => {
    document.querySelectorAll(".filtro").forEach(item => item.classList.remove("activo"));
    boton.classList.add("activo");
    filtroActual = boton.dataset.filtro;
    aplicarFiltros();
  });
});

buscador.addEventListener("input", aplicarFiltros);

limpiarBusqueda.addEventListener("click", () => {
  buscador.value = "";
  aplicarFiltros();
  buscador.focus();
});

sonidoBtn.addEventListener("click", () => {
  sonidoActivo = !sonidoActivo;
  sonidoBtn.textContent = sonidoActivo ? "🔊 Sonido: ACTIVADO" : "🔇 Sonido: DESACTIVADO";
  sonidoBtn.setAttribute("aria-pressed", String(sonidoActivo));
});

cerrarModal.addEventListener("click", cerrarVentana);

modal.addEventListener("click", evento => {
  if (evento.target === modal) cerrarVentana();
});

document.addEventListener("keydown", evento => {
  if (evento.key === "Escape" && modal.classList.contains("activo")) {
    cerrarVentana();
  }
});

document.getElementById("totalElementos").textContent = elementos.length;
crearTabla();

// ===== Simulador de Ejecución QA (v3: funciones) =====

// Constantes globales: se pueden usar desde cualquier función
const NOMBRE_APP = "Simulador de Ejecución QA";
const MAXIMO_CASOS = 20;
const MINIMO_RELEASE = 90;   // % para aprobar el release
const MINIMO_REVISION = 70;  // % para pedir revisión


// ==================== 1. ENTRADA DE DATOS ====================

// Función declarada: pide un texto y no deja avanzar si está vacío
function pedirTexto(mensaje) {
  let texto;
  do {
    texto = prompt(mensaje);
    if (texto === null || texto.trim() === "") {
      alert("Este dato no puede quedar vacío.");
    }
  } while (texto === null || texto.trim() === "");
  return texto.trim();
}

// Función declarada: pide un número entero dentro de un rango
function pedirNumero(mensaje, minimo, maximo) {
  let numero;
  do {
    numero = parseInt(prompt(mensaje + " (" + minimo + " a " + maximo + ")"));
    if (isNaN(numero) || numero < minimo || numero > maximo) {
      alert("Ingresá un número válido entre " + minimo + " y " + maximo + ".");
    }
  } while (isNaN(numero) || numero < minimo || numero > maximo);
  return numero;
}

// Función declarada: pide una letra que esté entre las opciones válidas
// Se reutiliza para el resultado de cada caso (A/F/B) y para seguir o no (S/N)
function pedirOpcion(mensaje, opcionesValidas) {
  let opcion = "";
  let esValida = false;
  do {
    const respuesta = prompt(mensaje);
    opcion = "";
    if (respuesta !== null) {
      opcion = respuesta.trim().toUpperCase();
    }
    esValida = opcion.length === 1 && opcionesValidas.includes(opcion);
    if (!esValida) {
      alert("Opción inválida. Probá de nuevo.");
    }
  } while (!esValida);
  return opcion;
}


// ==================== 2. PROCESAMIENTO ====================

// Función flecha: calcula un porcentaje en una sola línea
const calcularPorcentaje = (parte, total) => (parte / total) * 100;

// Función expresada: decide el veredicto según el porcentaje
const obtenerVeredicto = function (porcentaje, bloqueados) {
  if (porcentaje >= MINIMO_RELEASE && bloqueados === 0) {
    return "✅ Listo para release";
  } else if (porcentaje >= MINIMO_REVISION) {
    return "⚠️ Requiere revisión antes del release";
  } else {
    return "❌ No apto: reportar los bugs al equipo de desarrollo";
  }
};


// ==================== 3. SALIDA DE RESULTADOS ====================

// Función flecha: muestra el resultado de un caso en la consola
const mostrarCaso = (numero, estado) => console.log("Caso " + numero + ": " + estado);

// Función declarada: arma el resumen del ciclo y lo muestra
function mostrarResumen(tester, numeroCiclo, total, aprobados, fallidos, bloqueados) {
  const porcentaje = calcularPorcentaje(aprobados, total);
  const veredicto = obtenerVeredicto(porcentaje, bloqueados);

  const resumen = "Ciclo " + numeroCiclo + " | Tester: " + tester +
    "\nCasos ejecutados: " + total +
    "\nAprobados: " + aprobados +
    " | Fallidos: " + fallidos +
    " | Bloqueados: " + bloqueados +
    "\nPorcentaje de aprobación: " + porcentaje.toFixed(1) + "%" +
    "\nVeredicto: " + veredicto;

  console.log("--- Resumen del ciclo " + numeroCiclo + " ---");
  console.log(resumen);
  alert(resumen);
}


// ==================== CICLO DE PRUEBAS ====================

// Función declarada: ejecuta un ciclo completo usando las funciones anteriores
function ejecutarCiclo(tester, numeroCiclo) {
  // Variables locales: solo existen dentro de esta función (scope de función)
  let aprobados = 0;
  let fallidos = 0;
  let bloqueados = 0;

  console.log("=== Ciclo " + numeroCiclo + " ===");
  const totalCasos = pedirNumero("Ciclo " + numeroCiclo + ": ¿cuántos casos vas a ejecutar?", 1, MAXIMO_CASOS);

  for (let i = 1; i <= totalCasos; i++) {
    const resultado = pedirOpcion("Caso " + i + " de " + totalCasos +
      "\nResultado: A = Aprobado | F = Fallido | B = Bloqueado", "AFB");

    switch (resultado) {
      case "A":
        aprobados++;
        mostrarCaso(i, "✅ Aprobado");
        break;
      case "F":
        fallidos++;
        mostrarCaso(i, "❌ Fallido");
        break;
      case "B":
        bloqueados++;
        mostrarCaso(i, "⛔ Bloqueado");
        break;
    }
  }

  mostrarResumen(tester, numeroCiclo, totalCasos, aprobados, fallidos, bloqueados);
}


// ==================== PROGRAMA PRINCIPAL ====================

console.log("=== " + NOMBRE_APP + " ===");

const tester = pedirTexto("¿Cómo te llamás?");
alert("¡Hola " + tester + "! Vamos a ejecutar un ciclo de pruebas.");

let numeroCiclo = 0;
let continuar = "";

do {
  numeroCiclo++;
  ejecutarCiclo(tester, numeroCiclo);
  continuar = pedirOpcion("¿Querés ejecutar otro ciclo de pruebas? (S/N)", "SN");
} while (continuar === "S");

console.log("Fin de la sesión. Ciclos ejecutados: " + numeroCiclo);
alert("¡Gracias " + tester + "! Ejecutaste " + numeroCiclo + " ciclo(s) de pruebas.");

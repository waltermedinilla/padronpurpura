// Base de datos simulada con datos ficticios (solo para demostración)
// En producción, esto se conectaría a una API segura del estado
const baseDeDatosSimulada = {
  "30123456": "Escuela Nacional N°12 'Bartolomé Mitre', Av. Rivadavia 1234, CABA",
  "25987654": "Colegio San Martín, Calle Belgrano 567, Rosario, Santa Fe",
  "40111222": "Escuela Técnica N°3, Av. Corrientes 890, Córdoba Capital",
  "35678901": "Instituto Modelo, Av. 9 de Julio 456, Mendoza",
  "28765432": "Escuela Primaria N°45, Calle San Martín 789, La Plata"
};

// Función para limpiar y validar el DNI
function validarDNI(dni) {
  const dniLimpio = dni.replace(/\D/g, '');
  if (dniLimpio.length < 7 || dniLimpio.length > 8) {
    return null;
  }
  return dniLimpio;
}

// Función para mostrar mensajes
function mostrarResultado(mensaje, tipo) {
  const resultadoDiv = document.getElementById("resultado");
  resultadoDiv.className = tipo;
  resultadoDiv.innerHTML = `<p>${mensaje}</p>`;
  resultadoDiv.style.display = "block";
  resultadoDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

// Función principal de consulta
function consultarEscuela() {
  const dniInput = document.getElementById("dni");
  const boton = document.getElementById("consultarBtn");
  const dniOriginal = dniInput.value;
  
  const dniValido = validarDNI(dniOriginal);
  
  if (!dniValido) {
    mostrarResultado("⚠️ Por favor ingresa un DNI válido (7 u 8 dígitos numéricos).", "error");
    return;
  }
  
  boton.disabled = true;
  boton.textContent = "Consultando...";
  
  setTimeout(() => {
    if (baseDeDatosSimulada[dniValido]) {
      mostrarResultado(`
        <strong>✅ Tu lugar de votación es:</strong><br><br>
        ${baseDeDatosSimulada[dniValido]}
      `, "success");
    } else {
      mostrarResultado(`
        <strong>ℹ️ No encontramos tu DNI en el padrón electoral.</strong><br>
        Verifica que hayas ingresado correctamente tu número o consulta en 
        <a href="https://www.padron.gob.ar/" target="_blank" style="color:#1565c0; text-decoration:underline;">padron.gob.ar</a>
      `, "info");
    }
    
    boton.disabled = false;
    boton.textContent = "Consultar Lugar de Votación";
  }, 800);
}

// Eventos
document.addEventListener('DOMContentLoaded', () => {
  const dniInput = document.getElementById("dni");
  const consultarBtn = document.getElementById("consultarBtn");

  dniInput.addEventListener("input", function(e) {
    this.value = this.value.replace(/\D/g, '');
  });

  dniInput.addEventListener("keypress", function(e) {
    if (e.key === "Enter") {
      consultarEscuela();
    }
  });

  consultarBtn.addEventListener("click", consultarEscuela);

  // Prevenir envío accidental con Enter fuera del botón
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Enter' && e.target.tagName !== 'BUTTON' && e.target.id !== 'dni') {
      e.preventDefault();
    }
  });
});
const USUARIO_PAPATA = "Cristianherramientas";
const CONTRASENA_PAPITA = "Castillo1234"

const ingresoPapita = prompt ("Ingresa tu contraseña");

function validarPapita () {
const ingresoPapita = (usuarioPatata, contraseñaPapita) => {
    if (usuarioPatata === USUARIO_PATATA && contraseñaPapita === CONTRASENA_PAPITA) {
    console.log("Inicio de sesión exitoso");
    return true;
    } else {
        console.log("Acá no puedes entrar");
        return false;
    }
}
}
for (let index = 0; index < 3; index++) {
    let entradaPapa = ingresoPapita
    if (entradaPapa) {
        console.log("Saliendo del ciclo");
        break;
    } else {
      const malasPapas = PAPAS_MALAS - index - 1;
      if (malasPapas === 1) {
        console.log("Te queda 1 intento");
      } else if (malasPapas > 1) {
        console.log(Te quedan ${malasPapas} intentos);
        break;
      }
    }
}
do {
  const opcionPapas = prompt("MENÚ\n1. Ver herramientas\n2. Compraventa\n3. Alquiler\n4. Salir")
   if (opcionPapas === null){
    break;
   } else (opcionPapas === "") {
    console.warn ("Ingresa un valor para visualizar los productos");
   } 
  switch (opcionPapas) {
    case 1:
      console.log("Has elegido: Ver herramientas");
      break;
    case 2:
      console.log("Has elegido: Compraventa");
      break;
    case 3:
      console.log("Has elegido: Alquiler");
      break;
    case 4:
      console.log("Saliendo del programa");
      break;
    default:
      console.log("Opción no válida. Elija un número entre 1 y 4.");
  }
} while (opcion !== 4);

const destornillador1 = 100000;
const descuentoCristian = 0.30;
const descuentoNavideno = (destornillador1, descuentoCristian) => {
    return destornillador1 * descuentoCristian;
}
ingresoPapita()
validarPapita()
descuentoNavideno()
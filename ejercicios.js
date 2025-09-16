//1.En un formulario web pides al usuario su nombre completo y quieres asegurarte de 
// que no haya espacios al inicio o final, y además quieres mostrar cuántos caracteres 
// tiene el nombre sin contar los espacios.
import readline from 'readline';

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

 rl.question('Ingresa tu nombre completo: ', (nombre) => {

  const nombreLimpio = nombre.trim();
   const nombreSinEspacios = nombreLimpio.replaceAll(" ", "");
   const numCaract = nombreSinEspacios.length;

  console.log(`Nombrelimpio: "${nombreLimpio}"`);
  console.log(`Nombresinespacios: "${nombreSinEspacios}"`);
   console.log(`Cantidaddecaracteressinespacios: ${numCaract}`);

  rl.close();
});

//2. Un sistema de registro de usuarios necesita guardar todos los correoselectrónicos
//  en minúsculas para evitar duplicados causados pordiferencias en mayúsculas y minúsculas. Además,
// se requiere verificar si el correo pertenece al dominio @gmail.com antes de aceptarlo

rl.question('Ingresa tu correo electrónico: ', (correo) => {
  

   const correoNormalizado = correo.toLowerCase();
  

  const dominioValido = correoNormalizado.includes('@gmail.com');


   console.log(`Correonormalizado: ${correoNormalizado}`);

   if (dominioValido) {
    console.log('El dominio es válido (@gmail.com)');
   } else {
     console.log('El dominio NO es válido (debe ser @gmail.com)');
   }

   rl.close();
 });


//3. de un código generado automáticamente solo se requiere mostrar los
// últimos 4 caracteres

rl.question('Ingresa el código generado automáticamente: ', (codigo) => {
    const ultimos4 = codigo.slice(-4);
    console.log(`Últimos 4 caracteres: ${ultimos4}`);
  rl.close();
 });

//4. Un programador quiere saber en qué parte de su mensaje aparece la
// palabra error

rl.question('Ingresa tu mensaje: ', (mensaje) => {
    const posicion = mensaje.indexOf('error');
    if (posicion !== -1) {
        console.log(`La palabra "error" aparece en la posición: ${posicion}`);
    } else {
        console.log('La palabra "error" no se encontró en el mensaje.');
    }
    rl.close();
});

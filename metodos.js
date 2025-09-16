// importar el módulo
import readline from 'readline';

// Crear una interfaz de lectura
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Realizamos la pregunta al usuario
rl.question('Ingresa una frase: ', (frase) => {
  console.log('\n====== Tratamientos de cadena ======\n');

  // 1. length
  const fraseLength = frase.length;
  console.log(`1. Longitud de la frase es: ${fraseLength}`);

  // 2. toUpperCase
  const fraseMayusculas = frase.toUpperCase();
  console.log(`2. La frase en mayúsculas es: ${fraseMayusculas}`);

  // 3. toLowerCase
  const fraseMinus = frase.toLowerCase();
  console.log(`3. La frase en minúsculas es: ${fraseMinus}`);

  // 4. trim
  const fraseSinEspacios = frase.trim();
  console.log(`4. La frase sin espacios es: '${fraseSinEspacios}'`);

  // 5. substring
  const fraseSub = frase.substring(0, 5);
  console.log(`5. La subcadena de la frase es: '${fraseSub}'`);

  // 6. slice
  const fraseSlice = frase.slice(-5);
  console.log(`las ultimos 5 caracteres son: '${fraseSlice}'`);

  // 7. replace
  const fraseReemplazada = frase.replace('hola', 'adios');
  console.log(` La frase con 'hola' remplazado por 'adios'es: '${fraseReemplazada}'`);

  //8.replaceAll
  const fraseReemplazadaAll = frase.replaceAll('hola', 'adios');
  console.log(` La frase con todas las ocurrencias'hola' remplazado por 'adios' es: '${fraseReemplazadaAll}'`);

  // 9. split divide la frase en palabras separandolas por un espacio
  const palabras = frase.split(' ');
  console.log(`9. La frase dividida en palabras es: ${palabras}`);

  // 10. includes
  const incluyeHola = frase.includes('hola');
  console.log(` La frase incluye 'hola': ${incluyeHola}`);

  // 11. indexOf
  const indiceHola = frase.indexOf('hola');
  console.log(` El índice de la primera ocurrencia de  'hola' es: ${indiceHola}`);

  // 12. startsWith
  const empiezaConHola = frase.startsWith('hola');
  console.log(` La frase empieza con 'hola': ${empiezaConHola}`);

  // 13. endsWith
  const terminaConAdios = frase.endsWith('adios');
  console.log(` La frase termina con 'adios': ${terminaConAdios}`);
  
  rl.close();
});

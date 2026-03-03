let contador = 0;
let opcion;

do {
    opcion = parseInt(prompt(`
Contador: ${contador}
1. Incrementar
2. Decrementar
4. Salir
Elige opción:`));

    switch (opcion) {
        case 1:
            contador++;
            break;
        case 2:
            contador--;
            break;
        case 4:
            alert('¡Gracias!');
            break;
        default:
            alert('Opción inválida');
    }

    document.getElementById('resultado').innerHTML = 
        `Contador actual: ${contador}`;
} while (opcion !== 4);

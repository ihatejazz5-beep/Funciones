let nombre;
nombre = prompt('Ingrese su nombre', '');
while(!nombre) {
    alert("Introduce un nombre, por favor");
    nombre = prompt('Dime tu nombre', '');
}
alert(`Saludos ${nombre}, lee las instrucciones de la pagina`)
function meses() {
    let meses = ["Enero", "Febrero", "Marzo", "Abril",
        "Mayo", "Junio", "Julio", "Agosto", "Septiembre",
        "Octubre", "Noviembre", "Diciembre"];
    for(let i=0; i<= meses.length - 1; i++) {
        document.write('<br>');
        document.write("Mes " + (i + 1) + ": " + meses[i]);
    }
    document.write('<br>');
    document.write('<br>');
    document.write("Para volver a iniciar las funciones recarga la página");
}
function tablaMultiplicar(numero){   
    for(let j=1; j<=10; j++) {
        document.write('<br>');
        document.write(numero + " x " + j + " = " + numero*j);
    }
    document.write('<br>');
    document.write('<br>');
    document.write("Para volver a iniciar las funciones recarga la página");
}
function dias() {
    let dias = ["Lunes", "Martes", "Miércoles", "Jueves",
        "Viernes", "Sábado", "Domingo"];
    for(let l=0; l<= dias.length - 1; l++) {
        document.write('<br>');
        document.write("Días " + (l + 1) + ": " + dias[l]);
    }
    document.write('<br>');
    document.write('<br>');
    document.write("Para volver a iniciar las funciones recarga la página");
}
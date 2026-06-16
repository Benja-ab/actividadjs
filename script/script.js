var lista = [];
var contador = 1 ;

function Persona(id,nombre,rut,correo){
    this.id = id
    this.nombre = nombre
    this.rut = rut
    this.correo = correo
}

function agregar(){
    let nom = document.getElementById("cajanombre").value
    let rut = document.getElementById("cajarut").value
    let cor = document.getElementById("cajacorreo").value

    lista.push(new Persona(contador,nom,rut,cor))
    contador++;
    alert("agregado correctamente")
}


function ver(){
    for (let i = 0; i < lista.length; i++) {
        alert(
        
        lista[i].id + "-"+
        lista[i].nombre + "-" +
        lista[i].rut +"-" +
        lista[i].correo
    )

    }
}

function actualizar(){
    let id = parseInt(document.getElementById("cajaid").value)
    let persona = lista.find(p => p.id === id);
    if(persona){

    persona.nombre = document.getElementById("cajanombre").value
    persona.rut = document.getElementById("cajarut").value
    persona.correo = document.getElementById("cajacorreo").value
    alert("actualizado")}
    else{
        alert("no encontrado")
    }

}


function eliminar(){
    let id = parseInt(document.getElementById("cajaid").value);
    let nuevalista = lista.filter(p => p.id !== id);
    if(nuevalista.length < lista.length){
        lista = nuevalista;
        alert("se elimino")
    }
    else{
        alert("no encontrado")
    }
}



function verventana(){

    let v = window.open("width=400,height=400");

    v.document.write("<table border='1'>");

    for(let i = 0; i < lista.length; i++){

        v.document.write(
            "<tr><td>" + lista[i].id + "</td>" +
            "<td>" + lista[i].nombre + "</td>" +
            "<td>" + lista[i].rut + "</td>" +
            "<td>" + lista[i].correo + "</td></tr>"
        );

    }

    v.document.write("</table>");
}

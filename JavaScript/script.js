function mostrar() {
    window.document.getElementById("containerEscondido").style.display = "block"; 
    window.document.body.style.backgroundColor = "rgba(0,0,0,0.6)";

}


function Add() {
    window.document.getElementById("containerEscondido").style.display = "none";
    window.document.body.style.backgroundColor = "#D6D58E";
    window.document.getElementById("containerNotas").style.backgroundColor = "#005C53";


    var notas = window.document.getElementById("nota").value;


    var res1 = window.document.getElementById("res1");


    
    res1.innerHTML = notas



}


function apagar() {
    var res1 = window.document.getElementById("res1");


    res1.innerHTML = " "



}


const USER = "admin";
const PASS = "1234";

function login(){

const usuario = document.getElementById("user").value;
const senha = document.getElementById("pass").value;

if(usuario===USER && senha===PASS){

document.getElementById("login").style.display="none";
document.getElementById("painel").style.display="block";

}else{

alert("Usuário ou senha inválidos.");

}

}

function abrir(indice){

const abas=document.querySelectorAll(".tab");

abas.forEach(tab=>{

tab.classList.remove("active");

});

abas[indice].classList.add("active");

}

function toast(elemento){

const aviso=document.getElementById("toast");

if(elemento.checked){

aviso.innerHTML="Aplicado";

}else{

aviso.innerHTML="Desativado";

}

aviso.style.display="block";

setTimeout(()=>{

aviso.style.display="none";

},5000);

}

window.onload=function(){

const painel=document.getElementById("painel");

if(painel){

painel.style.display="none";

}

};
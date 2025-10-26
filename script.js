const numeros = [1,2,3,4,5,6,7,8,9,10];
const maioresQue5 = numeros.filter(num => num > 5);
const quadrados = numeros.map(num => num * num);
const soma = numeros.reduce((total, num) => total + num, 0);
console.log("Maiores que 5:", maioresQue5);
console.log("Quadrados:", quadrados);
console.log("Soma total:", soma);

const paragrafos = document.querySelectorAll(".texto");
paragrafos.forEach('(p, i) => console.log(Parágrafo ${i + 1}:, p.textContent)');

const titulo = document.getElementById("titulo");
titulo.textContent = "Bem-vindo ao JavaScript";
titulo.style.color = "red";

const botaoAdd = document.getElementById("adicionar");
const lista = document.getElementById("lista");
botaoAdd.addEventListener("click", () => {
  const item = document.createElement("li");
  item.textContent = "Novo item adicionado";
  lista.appendChild(item);
});

window.onload = function() {
  console.log("Página carregada com sucesso!");
  alert("Página carregada com sucesso!");
};

document.getElementById("botaoClique").addEventListener("click", () => {
  alert("Você clicou no botão!");
});

const campo = document.getElementById("campoTeclado");
campo.addEventListener("keydown", e => console.log("Tecla pressionada:", e.key));
campo.addEventListener("keyup", e => console.log("Tecla liberada:", e.key));

document.getElementById("meuFormulario").onsubmit = function(evento) {
  evento.preventDefault();
  const nome = document.getElementById("nome").value;
  alert('Formulário enviado! Nome: ${nome}');
};
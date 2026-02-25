const botao = document.getElementById("botao");
const texto = document.getElementById("texto");
const imagem = document.getElementById("imagem");

botao.addEventListener("click", ()=>{
    fetch("https://pokeapi.co/api/v2/pokemon/3")
    .then(resposta => resposta.json())
    .then(daods => {
           texto.textContent = daods.name;
           imagem.src = daods.sprites.front_default;

    });
});
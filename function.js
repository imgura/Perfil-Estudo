document.addEventListener("DOMContentLoaded", function() {
  const botao = document.getElementById("btn-girar");
  const foto = document.getElementById("profile-pic");

  botao.addEventListener("click", function() {
    foto.classList.add("girar");

    // remove a classe depois da animação para permitir novos cliques
    setTimeout(() => {
      foto.classList.remove("girar");
    }, 1000); // tempo igual ao da animação
  });
});

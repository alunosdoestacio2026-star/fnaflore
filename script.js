function nome (){
    alert("Bem Vindo ao Mundo de Five Nights at Freddy's");
}

onclick ="nome()"
document.getElementById("surpresa").innerHTML = "Clique aqui para uma surpresa!";

// Seleciona os elementos no DOM
const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.getElementById('nav-links');

// Adiciona um evento de clique ao botão
menuToggle.addEventListener('click', () => {
    // Alterna a classe 'active' na lista de links
    navLinks.classList.toggle('active');
});

submenu.style.display = "flex";

submenu.style.display = "none";  


// Seleciona o botão e o texto do HTML
const botao = document.getElementById('botao-card');
const texto = document.getElementById('texto-escondido');

// Adiciona o evento de clique no botão
botao.addEventListener('click', function() {
    // O toggle adiciona a classe se ela não existir, ou remove se ela já existir
    texto.classList.toggle('esconder');
    
    // Opcional: Mudar o texto do botão dinamicamente
    if (texto.classList.contains('esconder')) {
        botao.textContent = 'Mostrar mais';
    } else {
        botao.textContent = 'Mostrar menos';
    }
});

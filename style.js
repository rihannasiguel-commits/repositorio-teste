// Função para o Sistema de Curtidas
function toggleLike(button) {
    const countSpan = button.querySelector('.like-count');
    let currentLikes = parseInt(countSpan.innerText);
    
    if (button.classList.contains('liked')) {
        button.classList.remove('liked');
        countSpan.innerText = currentLikes - 1;
    } else {
        button.classList.add('liked');
        countSpan.innerText = currentLikes + 1;
    }
}

// Listas de dados para o Gerador de OCs (Original Characters)
const estilos = ["Gótico Fofo", "Colegial", "Cyberpunk", "Estilo Soft/Pastel", "Aventureiro Fantasia", "Anos 90"];
const coresCabelo = ["Rosa Chiclete", "Azul Pastel com Mechas Brancas", "Preto com franja roxa", "Loiro Platinado", "Castanho Chocolate"];
const acessorios = ["Fones de ouvido de gatinho", "Óculos redondos e asas de anjo", "Tapa-olho e presilhas", "Coroa de flores", "Capuz de moletom oversized"];
const personalidade = ["Tímido e adora livros", "Energético e fã de K-pop", "Misterioso e fã de jogos", "Gentil e protetor da natureza"];

// Função para gerar uma ideia aleatória de OC
function generateOC() {
    const randomEstilo = estilos[Math.floor(Math.random() * estilos.length)];
    const randomCabelo = coresCabelo[Math.floor(Math.random() * coresCabelo.length)];
    const randomAcessorio = acessorios[Math.floor(Math.random() * acessorios.length)];
    const randomPerso = personalidade[Math.floor(Math.random() * personalidade.length)];

    const resultBox = document.getElementById('oc-result');
    
    resultBox.innerHTML = `
        <p><strong>Estilo:</strong> ${randomEstilo}</p>
        <p><strong>Cabelo:</strong> ${randomCabelo}</p>
        <p><strong>Acessório Principal:</strong> ${randomAcessorio}</p>
        <p><strong>Personalidade:</strong> ${randomPerso}</p>
    `;
    
    resultBox.style.display = 'block';
}
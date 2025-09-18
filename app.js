// app.js - Amigo Secreto

// Lista para armazenar os nomes adicionados
let listaAmigos = [];

// Função para adicionar um amigo à lista
function adicionarAmigo() {
    const input = document.getElementById('amigo'); // Pega o campo de input
    const nome = input.value.trim(); // Remove espaços extras do início e fim

    // Validação: se o campo estiver vazio
    if (nome === '') {
        alert('Por favor, digite um nome válido!');
        return; // Sai da função sem adicionar
    }

    // Adiciona o nome à lista
    listaAmigos.push(nome);

    // Atualiza a lista visível na tela
    atualizarLista();

    // Limpa o campo de input
    input.value = '';
}

// Função para atualizar a lista visível na tela
function atualizarLista() {
    const listaUl = document.getElementById('listaAmigos');
    listaUl.innerHTML = ''; // Limpa a lista antes de redesenhar

    // Percorre cada nome da lista e cria um item de lista (<li>)
    listaAmigos.forEach((nome, index) => {
        const li = document.createElement('li');
        li.textContent = `${index + 1}. ${nome}`;
        listaUl.appendChild(li);
    });
}

// Função para sortear um amigo da lista
function sortearAmigo() {
    const resultadoUl = document.getElementById('resultado');

    // Validação: se não houver nomes na lista
    if (listaAmigos.length === 0) {
        alert('Adicione pelo menos um amigo para sortear!');
        return;
    }

    // Sorteio aleatório: gera um índice entre 0 e listaAmigos.length - 1
    const indiceSorteado = Math.floor(Math.random() * listaAmigos.length);
    const amigoSorteado = listaAmigos[indiceSorteado];

    // Exibe o resultado na tela
    resultadoUl.innerHTML = `O amigo secreto sorteado é: ${amigoSorteado}`;
}
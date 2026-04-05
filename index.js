
const btn = document.querySelector('.btn'); // botão que abre o modal
const overlayModal = document.querySelector('.overlay'); // fundo escuro (modal)
const Novo_li = document.querySelector('#Novo_li'); // input
const btn_novo_li = document.querySelector('#btn_novo_li'); // botão do form
const ul = document.querySelector('ul'); // lista
const form = document.querySelector('form'); // formulário



// carrega lista salva ou cria uma nova vazia
const lista = JSON.parse(localStorage.getItem('lista')) || [];


function renderizarLista() {
    ul.innerHTML = ''; // limpa a lista antes de recriar

    lista.forEach((tarefa, index) => {
        const strong = document.createElement('strong');
        const li = document.createElement('li');
        li.textContent = tarefa;
        const btnExcluir = document.createElement('button');
        btnExcluir.textContent = 'X';
        btnExcluir.classList.add('btn-excluir');
        li.appendChild(btnExcluir);
        strong.appendChild(li);

        // evento de clique
        btnExcluir.addEventListener('click', () => {
            excluirItem(index);
        });
            
        // animação opcional
        setTimeout(() => {
            li.classList.add('fade-in');
        }, 10);
        
        ul.appendChild(strong);
    });
}

function excluirItem(index) {
    lista.splice(index, 1); // remove do array

    localStorage.setItem('lista', JSON.stringify(lista)); // salva
    
    renderizarLista(); // atualiza tela
}

function salvarLista() {
    localStorage.setItem('lista', JSON.stringify(lista));
}


form.addEventListener('submit', function (event) {
    event.preventDefault(); // evita recarregar a página

    // pega o valor atual do input
    const valor = Novo_li.value.trim();

    // impede adicionar vazio
    if (!valor) return;

    // adiciona no array
    lista.push(valor);

    // salva no localStorage
    salvarLista();

    // atualiza a tela
    renderizarLista();

    // limpa input e fecha modal
    Novo_li.value = '';
    overlayModal.classList.remove('ativo');
    btn_novo_li.blur();
});


btn.addEventListener('click', function () {
    overlayModal.classList.add('ativo');
    Novo_li.focus();
});


window.addEventListener('keydown', function (e) {

    // se já estiver aberto, ignora
    if (overlayModal.classList.contains('ativo')) return;

    // abre com ENTER ou ESPAÇO
    if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();

        overlayModal.classList.add('ativo');
        Novo_li.value = '';
        Novo_li.focus();
    }
});



overlayModal.addEventListener('click', function (e) {
    if (e.target === overlayModal) {
        overlayModal.classList.remove('ativo');
    }
});

renderizarLista();
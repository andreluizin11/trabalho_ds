
const API = 'http://localhost:3000/tarefas';

// Buscar tarefas
async function carregarTarefas() {
    const resposta = await fetch(API);
    const tarefas = await resposta.json();

    const lista = document.getElementById('lista');
    lista.innerHTML = '';

    tarefas.forEach(tarefa => {
        const item = document.createElement('li');

        item.innerHTML = `
            <span>${tarefa.title}</span>
            <button onclick="editarTarefa(${tarefa.id}, '${tarefa.title.replace(/'/g, "\\'")}', ${tarefa.completed})">Editar</button>
            <button onclick="deletarTarefa(${tarefa.id})">Excluir</button>
        `;

        lista.appendChild(item);
    });
}

// Adicionar tarefa
async function adicionarTarefa() {
    const campo = document.getElementById('titulo');
    const title = campo.value.trim();

    if (!title) {
        alert('Digite uma tarefa!');
        return;
    }

    await fetch(API, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title })
    });

    campo.value = '';
    carregarTarefas();
}

// Editar tarefa
async function editarTarefa(id, title, completed) {
    const novoTitulo = prompt('Digite o novo título:', title);

    if (novoTitulo === null || !novoTitulo.trim()) return;

    await fetch(`${API}/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            title: novoTitulo.trim(),
            completed
        })
    });

    carregarTarefas();
}

// Excluir tarefa
async function deletarTarefa(id) {
    if (!confirm('Deseja excluir esta tarefa?')) return;

    await fetch(`${API}/${id}`, {
        method: 'DELETE'
    });

    carregarTarefas();
}

// Carregar ao abrir a página
carregarTarefas();

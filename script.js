let tarefas = [];

function carregar() {
    let dados = localStorage.getItem("projeto_web");
    if (dados) {
        tarefas = JSON.parse(dados);
    }
    mostrar();
}

function salvar() {
    localStorage.setItem("projeto_web", JSON.stringify(tarefas));
}

function adicionar() {
    let titulo = document.getElementById("titulo").value;
    if (titulo.trim() === "") {
        alert("Digite um título!");
        return;
    }

    let nova = {
        id: Date.now(),
        titulo: titulo,
        descricao: document.getElementById("descricao").value,
        prioridade: document.getElementById("prioridade").value,
        vencimento: document.getElementById("vencimento").value,
        status: "afazer"
    };

    tarefas.push(nova);
    salvar();
    mostrar();
}

function excluir(id) {
    tarefas = tarefas.filter(t => t.id !== id);
    salvar();
    mostrar();
}

function mudarStatus(id, novo) {
    for (let t of tarefas) {
        if (t.id === id) {
            t.status = novo;
        }
    }
    salvar();
    mostrar();
}

function mostrar() {
    document.getElementById("afazer").innerHTML = "<h2>A Fazer</h2>";
    document.getElementById("progresso").innerHTML = "<h2>Em Progresso</h2>";
    document.getElementById("feito").innerHTML = "<h2>Concluído</h2>";

    for (let t of tarefas) {
        let div = document.createElement("div");
        div.className = "task";
        div.innerHTML = `
            <strong>${t.titulo}</strong><br>
            ${t.descricao}<br>
            <span class="${t.prioridade}">Prioridade: ${t.prioridade}</span><br>
            Vencimento: ${t.vencimento || "-"}<br>
            <button onclick="excluir(${t.id})">Excluir</button><br><br>
            <button onclick="mudarStatus(${t.id}, 'afazer')">A Fazer</button>
            <button onclick="mudarStatus(${t.id}, 'progresso')">Progresso</button>
            <button onclick="mudarStatus(${t.id}, 'feito')">Feito</button>
        `;

        if (t.status === "afazer") document.getElementById("afazer").appendChild(div);
        if (t.status === "progresso") document.getElementById("progresso").appendChild(div);
        if (t.status === "feito") document.getElementById("feito").appendChild(div);
    }
}

carregar();

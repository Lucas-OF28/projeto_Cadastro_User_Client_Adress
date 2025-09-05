window.onload = () => {
    initDb();
    listarClientes();
};

function listarClientes() {
    const clientes = alasql("SELECT * FROM clientes");
    const tbody = document.getElementById("listaClientes");
    tbody.innerHTML = "";

    clientes.forEach(c => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td>${c.nome}</td>
            <td>${c.cpf}</td>
            <td>${c.dataNascimento}</td>
            <td>${c.telefone}</td>
            <td>${c.celular}</td>
            <td>
                <button class="btn btn-sm btn-primary me-1" onclick="abrirEnderecos(${c.id})">Endereços</button>
                <button class="btn btn-sm btn-danger" onclick="deletarCliente(${c.id})">Excluir</button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

function addCliente() {
    const nome = document.getElementById("nome").value.trim();
    const cpf = document.getElementById("cpf").value.trim();
    const nascimento = document.getElementById("nascimento").value.trim();
    const telefone = document.getElementById("telefone").value.trim();
    const celular = document.getElementById("celular").value.trim();

    if (!nome || !cpf || !nascimento || !telefone || !celular) {
        alert("Todos os campos são obrigatórios!");
        return;
    }

    if (alasql("SELECT * FROM clientes WHERE cpf=?", [cpf]).length > 0) {
        alert("Cliente já existe!");
        return;
    }

    alasql("INSERT INTO clientes VALUES(?,?,?,?,?,?)", [nextClienteId, nome, cpf, nascimento, telefone, celular]);
    nextClienteId++;
    saveDb();
    listarClientes();

    document.getElementById("nome").value = "";
    document.getElementById("cpf").value = "";
    document.getElementById("nascimento").value = "";
    document.getElementById("telefone").value = "";
    document.getElementById("celular").value = "";
}

function deletarCliente(clienteId) {
    if (!confirm("Deseja excluir este cliente e todos os endereços?")) return;

    alasql("DELETE FROM enderecos WHERE clienteId=?", [clienteId]);
    alasql("DELETE FROM clientes WHERE id=?", [clienteId]);
    saveDb();
    listarClientes();
}

function abrirEnderecos(clienteId) {
    localStorage.setItem("clienteSelecionado", clienteId);
    window.location.href = "enderecos.html";
}

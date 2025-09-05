window.onload = () => {
    initDb();
    clienteId = parseInt(localStorage.getItem("clienteSelecionado"));
    if (!clienteId) {
        alert("Cliente não selecionado!");
        window.location.href = "clientes.html";
        return;
    }
    listarEnderecos();
};

function listarEnderecos() {
    const enderecos = alasql("SELECT * FROM enderecos WHERE clienteId=?", [clienteId]);
    const tbody = document.getElementById("listaEnderecos");
    tbody.innerHTML = "";

    enderecos.forEach(e => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td>${e.cep}</td>
            <td>${e.rua}</td>
            <td>${e.bairro}</td>
            <td>${e.cidade}</td>
            <td>${e.estado}</td>
            <td>${e.pais}</td>
            <td>${e.principal ? "Sim" : "Não"}</td>
            <td>
                <button class="btn btn-sm btn-danger" onclick="deletarEndereco(${e.id})">Excluir</button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

function addEndereco() {
    const cep = document.getElementById("cep").value.trim();
    const rua = document.getElementById("rua").value.trim();
    const bairro = document.getElementById("bairro").value.trim();
    const cidade = document.getElementById("cidade").value.trim();
    const estado = document.getElementById("estado").value.trim();
    const pais = document.getElementById("pais").value.trim();
    let principal = document.getElementById("principal").checked;

    if (!cep || !rua || !bairro || !cidade || !estado || !pais) {
        alert("Todos os campos são obrigatórios!");
        return;
    }

    const enderecosExistentes = alasql("SELECT * FROM enderecos WHERE clienteId=?", [clienteId]);

    if (enderecosExistentes.length === 0) {
        principal = true;
    } else if (principal) {
        alasql("UPDATE enderecos SET principal=false WHERE clienteId=?", [clienteId]);
    }

    alasql("INSERT INTO enderecos VALUES(?,?,?,?,?,?,?,?,?)", [nextEnderecoId, cep, rua, bairro, cidade, estado, pais, clienteId, principal]);
    nextEnderecoId++;
    saveDb();
    listarEnderecos();

    document.getElementById("cep").value = "";
    document.getElementById("rua").value = "";
    document.getElementById("bairro").value = "";
    document.getElementById("cidade").value = "";
    document.getElementById("estado").value = "";
    document.getElementById("pais").value = "";
    document.getElementById("principal").checked = false;
}


function deletarEndereco(enderecoId) {
    if (!confirm("Deseja excluir este endereço?")) return;

    alasql("DELETE FROM enderecos WHERE id=?", [enderecoId]);
    saveDb();
    listarEnderecos();
}


function logout() {
    localStorage.removeItem("loggedUser");
    window.location.href = "index.html";
}

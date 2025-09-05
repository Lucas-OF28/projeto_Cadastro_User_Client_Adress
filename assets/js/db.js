let nextClienteId = 1;
let nextEnderecoId = 1;

function initDb() {
    if (!alasql.tables.usuarios) {
        alasql("CREATE TABLE usuarios (id INT IDENTITY, username STRING UNIQUE, senha STRING)");
    }
    if (!alasql.tables.clientes) {
        alasql(`CREATE TABLE clientes (
            id INT, nome STRING, cpf STRING UNIQUE, dataNascimento STRING,
            telefone STRING, celular STRING
        )`);
    }
    if (!alasql.tables.enderecos) {
        alasql(`CREATE TABLE enderecos (
            id INT, cep STRING, rua STRING, bairro STRING, cidade STRING,
            estado STRING, pais STRING, clienteId INT, principal BOOLEAN
        )`);
    }

    const dbJson = localStorage.getItem("miniapp_db");
    if (dbJson) {
        const db = JSON.parse(dbJson);
        if (db.clientes) { 
            alasql("DELETE FROM clientes");
            db.clientes.forEach(c => alasql("INSERT INTO clientes VALUES(?,?,?,?,?,?)", [c.id, c.nome, c.cpf, c.dataNascimento, c.telefone, c.celular]));
            nextClienteId = Math.max(...db.clientes.map(c => c.id)) + 1;
        }
        if (db.enderecos) { 
            alasql("DELETE FROM enderecos");
            db.enderecos.forEach(e => alasql("INSERT INTO enderecos VALUES(?,?,?,?,?,?,?,?,?)", [e.id, e.cep, e.rua, e.bairro, e.cidade, e.estado, e.pais, e.clienteId, e.principal]));
            nextEnderecoId = Math.max(...db.enderecos.map(e => e.id)) + 1;
        }
    }
}

function saveDb() {
    const usuarios = alasql("SELECT * FROM usuarios");
    const clientes = alasql("SELECT * FROM clientes");
    const enderecos = alasql("SELECT * FROM enderecos");
    const db = { usuarios, clientes, enderecos };
    localStorage.setItem("miniapp_db", JSON.stringify(db));
}

// Import / Export JSON
function importDb() {
    let input = document.createElement("input");
    input.type = "file";
    input.accept = "application/json";
    input.onchange = e => {
        let file = e.target.files[0];
        let reader = new FileReader();
        reader.onload = event => {
            const data = JSON.parse(event.target.result);
            if (data.usuarios) data.usuarios.forEach(u => alasql("INSERT INTO usuarios VALUES ?", [u]));
            if (data.clientes) data.clientes.forEach(c => alasql("INSERT INTO clientes VALUES ?", [c]));
            if (data.enderecos) data.enderecos.forEach(e => alasql("INSERT INTO enderecos VALUES ?", [e]));
            saveDb();
            alert("Banco importado com sucesso!");
            location.reload();
        };
        reader.readAsText(file);
    };
    input.click();
}

function exportDb() {
    saveDb();
    const dbJson = localStorage.getItem("miniapp_db");
    const blob = new Blob([dbJson], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "db.json";
    a.click();
    URL.revokeObjectURL(url);
}

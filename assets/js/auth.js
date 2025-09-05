window.onload = initDb;

function login() {
    const user = document.getElementById("username").value.trim();
    const pass = document.getElementById("password").value.trim();

    const res = alasql("SELECT * FROM usuarios WHERE username=? AND senha=?", [user, pass]);

    if (res.length > 0) {
        localStorage.setItem("loggedUser", user);
        window.location.href = "clientes.html";
    } else {
        alert("Usuário ou senha inválidos");
    }
}

function register() {
    const user = document.getElementById("newUser").value.trim();
    const pass = document.getElementById("newPass").value.trim();

    if (!user || !pass) {
        alert("Todos os campos são obrigatórios!");
        return;
    }

    const existe = alasql("SELECT * FROM usuarios WHERE username=?", [user]);
    if (existe.length > 0) {
        alert("Já existe um usuário com esse nome!");
        return;
    }

    alasql("INSERT INTO usuarios (username, senha) VALUES(?,?)", [user, pass]);
    saveDb();
    alert("Usuário cadastrado com sucesso!");
}

function logout() {
    localStorage.removeItem("loggedUser");
    window.location.href = "index.html";
}

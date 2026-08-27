//CADASTRO DE AGENDAMENTO
function cadastrarAgendamento() {
    let usuario = localStorage.getItem("usuario");
    if (usuario === null) {
        alert("Crie uma conta antes de agendar.");
        return;
    }

    let usuarioLogado = localStorage.getItem("usuarioLogado");
    if (usuarioLogado !== "true") {
        alert("Entre na sua conta antes de agendar.");
        window.location.href = "conta.html";
        return;
    }

    let nome = document.getElementById("nome").value;
    let telefone = document.getElementById("telefone").value;
    let idade = document.getElementById("idade").value;
    let data = document.getElementById("data").value;
    let horario = document.getElementById("horario").value;
    let servico = document.getElementById("servico").value;

    localStorage.setItem("nomeCliente", nome);
    localStorage.setItem("telefoneCliente", telefone);
    localStorage.setItem("idade", idade);
    localStorage.setItem("data", data);
    localStorage.setItem("horario", horario);
    localStorage.setItem("servico", servico);

    alert("Agendamento realizado com sucesso!");
}

//DATA MÍNIMA
let campoData = document.getElementById("data");
if (campoData !== null) {
    let hoje = new Date().toISOString().split("T")[0];
    campoData.min = hoje;
}

//MOSTRAR CADASTRO
function mostrarCadastro() {
    document.getElementById("login").style.display = "none";
    document.getElementById("cadastro").style.display = "block";
}

//MOSTRAR LOGIN
function mostrarLogin() {
    document.getElementById("cadastro").style.display = "none";
    document.getElementById("login").style.display = "block";
}

//CADASTRAR CONTA
function cadastrar() {
    let nome = document.getElementById("nomeCadastro").value;
    let email = document.getElementById("emailCadastro").value;
    let senha = document.getElementById("senhaCadastro").value;
    let telefone = document.getElementById("telefoneCadastro").value;

    let usuario = {nome: nome, email: email, senha: senha, telefone: telefone};
    localStorage.setItem("usuario", JSON.stringify(usuario));

    alert("Conta criada com sucesso!");
    mostrarLogin();
}

//ENTRAR NA CONTA
function entrar() {
    let email = document.getElementById("emaillogin").value;
    let senha = document.getElementById("senhaLogin").value;
    let usuario = JSON.parse(localStorage.getItem("usuario"));

    if (usuario === null) {
        alert("Você ainda não possui uma conta.");
        return;
    }

    if (email === usuario.email && senha === usuario.senha) {
        localStorage.setItem("usuarioLogado", "true");
        alert("Login realizado com sucesso!");
        window.location.href = "index.html";
    } else {
        alert("E-mail ou senha incorretos.");
    }
}

//TROCA CONTA POR MINHA CONTA
let usuarioLogado = localStorage.getItem("usuarioLogado");
let linkConta = document.getElementById("conta");

if (usuarioLogado === "true" && linkConta !== null) {
    linkConta.innerText = "Minha conta";
    linkConta.href = "conta.html";
}

//CARREGAR CONTA
function carregarConta() {
    let usuario = JSON.parse(localStorage.getItem("usuario"));
    if (usuario === null) return;

    let nomeUsuario = document.getElementById("nomeUsuario");
    let emailUsuario = document.getElementById("emailUsuario");
    let telefoneUsuario = document.getElementById("telefoneUsuario");

    if (nomeUsuario !== null) nomeUsuario.innerText = usuario.nome;
    if (emailUsuario !== null) emailUsuario.innerText = usuario.email;
    if (telefoneUsuario !== null) telefoneUsuario.innerText = usuario.telefone;

    let dados = {
        servico: localStorage.getItem("servico"),
        nome: localStorage.getItem("nomeCliente"),
        telefone: localStorage.getItem("telefoneCliente"),
        idade: localStorage.getItem("idade"),
        data: localStorage.getItem("data"),
        horario: localStorage.getItem("horario")
    };

    let campos = {
        servico: "servicoAgendamento",
        nome: "nomeAgendamento",
        telefone: "telefoneAgendamento",
        idade: "idadeAgendamento",
        data: "dataAgendamento",
        horario: "horarioAgendamento"
    };

    for (let dado in campos) {
        let campo = document.getElementById(campos[dado]);
        if (campo !== null) {
            campo.innerText = dados[dado] !== null ? dados[dado] : "Nenhum agendamento";
        }
    }
}

//MOSTRAR INFORMAÇÕES
function mostrarInformacoes() {
    document.getElementById("informacoesConta").style.display = "block";
    document.getElementById("agendamentos").style.display = "none";
}

//MOSTRAR AGENDAMENTOS
function mostrarAgendamentos() {
    document.getElementById("informacoesConta").style.display = "none";
    document.getElementById("agendamentos").style.display = "block";
    carregarConta();
}

//REMOVER AGENDAMENTO
function removerAgendamento() {
    if (confirm("Deseja realmente remover o agendamento?")) {
        localStorage.removeItem("nomeCliente");
        localStorage.removeItem("telefoneCliente");
        localStorage.removeItem("idade");
        localStorage.removeItem("data");
        localStorage.removeItem("horario");
        localStorage.removeItem("servico");

        alert("Agendamento removido com sucesso!");
        carregarConta();
    }
}

//SAIR DA CONTA
function sair() {
    localStorage.removeItem("usuarioLogado");
    alert("Você saiu da conta.");
    window.location.href = "index.html";
}

//VERIFICAR TELA DA CONTA
let minhaConta = document.getElementById("minhaConta");

if (minhaConta !== null) {
    if (usuarioLogado === "true") {
        document.getElementById("login").style.display = "none";
        document.getElementById("cadastro").style.display = "none";
        minhaConta.style.display = "block";
        carregarConta();
    } else {
        minhaConta.style.display = "none";
        document.getElementById("cadastro").style.display = "none";
        document.getElementById("login").style.display = "block";
    }
}
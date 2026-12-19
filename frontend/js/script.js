// Recupera os dados salvos no navegador
let produtos = JSON.parse(localStorage.getItem("produtos")) || [];
let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

// Elementos HTML
const formProduto = document.getElementById("form-produto");
const listaProdutos = document.getElementById("lista-produtos");

const formUsuario = document.getElementById("form-usuario");
const listaUsuarios = document.getElementById("lista-usuarios");

// SALVAR PRODUTOS
function salvarProdutos() {
  localStorage.setItem("produtos", JSON.stringify(produtos));
}

// SALVAR USUÁRIOS
function salvarUsuarios() {
  localStorage.setItem("usuarios", JSON.stringify(usuarios));
}

// CADASTRAR PRODUTO
formProduto.addEventListener("submit", function (event) {
  event.preventDefault();

  const nome = document.getElementById("nome").value.trim();
  const categoria = document.getElementById("categoria").value.trim();
  const preco = Number(document.getElementById("preco").value);
  const estoque = Number(document.getElementById("estoque").value);

  if (!nome || !categoria) {
    alert("Preencha todos os campos!");
    return;
  }

  if (!Number.isFinite(preco) || preco <= 0) {
    alert("Informe um preço válido!");
    return;
  }

  if (!Number.isInteger(estoque) || estoque < 0) {
    alert("O estoque não pode ser negativo e deve ser inteiro!");
    return;
  }

  const produto = {
    id: Date.now(),
    nome: nome,
    categoria: categoria,
    preco: preco,
    estoque: estoque,
  };

  produtos.push(produto);

  salvarProdutos();

  mostrarProdutos();

  formProduto.reset();

  alert("Produto cadastrado com sucesso!");
});

// MOSTRAR PRODUTOS
function mostrarProdutos() {
  listaProdutos.innerHTML = "";

  if (produtos.length === 0) {
    listaProdutos.innerHTML = "<p>Nenhum produto cadastrado ainda.</p>";
    return;
  }

  produtos.forEach(function (produto) {
    const item = document.createElement("div");

    item.innerHTML = `
            <h3>${produto.nome}</h3>
            <p>Categoria: ${produto.categoria}</p>
            <p>Preço: R$ ${produto.preco.toFixed(2)}</p>
            <p>Estoque: ${produto.estoque}</p>
            <hr>
        `;

    listaProdutos.appendChild(item);
  });
}

// CADASTRAR USUÁRIO
formUsuario.addEventListener("submit", function (event) {
  event.preventDefault();

  const nome = document.getElementById("nome-usuario").value.trim();
  const email = document
    .getElementById("email-usuario")
    .value.trim()
    .toLowerCase();

  if (!nome || !email) {
    alert("Preencha todos os campos!");
    return;
  }

  const emailExiste = usuarios.some(function (usuario) {
    return usuario.email === email;
  });

  if (emailExiste) {
    alert("Este e-mail já está cadastrado!");
    return;
  }

  const usuario = {
    id: Date.now(),
    nome: nome,
    email: email,
  };

  usuarios.push(usuario);

  salvarUsuarios();

  mostrarUsuarios();

  formUsuario.reset();

  alert("Usuário cadastrado com sucesso!");
});

// MOSTRAR USUÁRIOS
function mostrarUsuarios() {
  listaUsuarios.innerHTML = "";

  usuarios.forEach(function (usuario) {
    const item = document.createElement("p");

    item.textContent = usuario.nome + " - " + usuario.email;

    listaUsuarios.appendChild(item);
  });
}

// CARREGAR DADOS AO ABRIR A PÁGINA
mostrarProdutos();
mostrarUsuarios();

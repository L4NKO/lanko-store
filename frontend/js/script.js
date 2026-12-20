// Endereço do backend local
const API_URL = "http://localhost:3002";

// Elementos HTML
const formProduto = document.getElementById("form-produto");
const listaProdutos = document.getElementById("lista-produtos");

const formUsuario = document.getElementById("form-usuario");
const listaUsuarios = document.getElementById("lista-usuarios");

// CADASTRAR PRODUTO NO MYSQL
formProduto.addEventListener("submit", async function (event) {
  event.preventDefault();

  const nome = document.getElementById("nome").value.trim();
  const id_categoria = Number(document.getElementById("categoria").value);
  const preco = Number(document.getElementById("preco").value);
  const estoque = Number(document.getElementById("estoque").value);

  if (!nome || !id_categoria) {
    alert("Preencha todos os campos!");
    return;
  }

  if (!Number.isFinite(preco) || preco <= 0) {
    alert("Informe um preço válido!");
    return;
  }

  if (!Number.isInteger(estoque) || estoque < 0) {
    alert("O estoque deve ser um número inteiro e não negativo!");
    return;
  }

  try {
    const resposta = await fetch(`${API_URL}/produtos`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ nome, id_categoria, preco, estoque }),
    });

    const dados = await resposta.json();

    if (!resposta.ok) {
      alert(dados.mensagem || "Não foi possível cadastrar o produto.");
      return;
    }

    formProduto.reset();
    await mostrarProdutos();

    alert("Produto cadastrado com sucesso no banco de dados!");
  } catch (erro) {
    console.error("Erro ao cadastrar produto:", erro);
    alert("Não foi possível conectar ao servidor.");
  }
});

// CONSULTAR PRODUTOS NO MYSQL
async function mostrarProdutos() {
  try {
    const resposta = await fetch(`${API_URL}/produtos`);

    if (!resposta.ok) {
      throw new Error("Erro ao consultar produtos.");
    }

    const produtos = await resposta.json();

    listaProdutos.innerHTML = "";

    if (produtos.length === 0) {
      listaProdutos.innerHTML = "<p>Nenhum produto cadastrado ainda.</p>";
      return;
    }

    produtos.forEach(function (produto) {
      const item = document.createElement("div");

      const titulo = document.createElement("h3");
      titulo.textContent = produto.nome;

      const categoria = document.createElement("p");
      categoria.textContent = `Categoria: ${produto.categoria}`;

      const preco = document.createElement("p");
      preco.textContent = `Preço: R$ ${Number(produto.preco).toFixed(2)}`;

      const estoque = document.createElement("p");
      estoque.textContent = `Estoque: ${produto.estoque}`;

      const linha = document.createElement("hr");

      item.append(titulo, categoria, preco, estoque, linha);
      listaProdutos.appendChild(item);
    });
  } catch (erro) {
    console.error("Erro ao consultar produtos:", erro);
    listaProdutos.innerHTML = "<p>Não foi possível carregar os produtos.</p>";
  }
}

// CADASTRAR USUÁRIO NO MYSQL
formUsuario.addEventListener("submit", async function (event) {
  event.preventDefault();

  const nome = document.getElementById("nome-usuario").value.trim();
  const email = document
    .getElementById("email-usuario")
    .value.trim()
    .toLowerCase();
  const senha = document.getElementById("senha-usuario").value;

  if (!nome || !email || !senha) {
    alert("Preencha todos os campos!");
    return;
  }

  try {
    const resposta = await fetch(`${API_URL}/usuarios`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ nome, email, senha }),
    });

    const dados = await resposta.json();

    if (!resposta.ok) {
      alert(dados.mensagem || "Não foi possível cadastrar o usuário.");
      return;
    }

    formUsuario.reset();
    await mostrarUsuarios();

    alert("Usuário cadastrado com sucesso no banco de dados!");
  } catch (erro) {
    console.error("Erro ao cadastrar usuário:", erro);
    alert("Não foi possível conectar ao servidor.");
  }
});

// CONSULTAR USUÁRIOS NO MYSQL
async function mostrarUsuarios() {
  try {
    const resposta = await fetch(`${API_URL}/usuarios`);

    if (!resposta.ok) {
      throw new Error("Erro ao consultar usuários.");
    }

    const usuarios = await resposta.json();

    listaUsuarios.innerHTML = "";

    if (usuarios.length === 0) {
      listaUsuarios.innerHTML = "<p>Nenhum usuário cadastrado ainda.</p>";
      return;
    }

    usuarios.forEach(function (usuario) {
      const item = document.createElement("p");
      item.textContent = usuario.nome + " - " + usuario.email;
      listaUsuarios.appendChild(item);
    });
  } catch (erro) {
    console.error("Erro ao consultar usuários:", erro);
    listaUsuarios.innerHTML = "<p>Não foi possível carregar os usuários.</p>";
  }
}

// CARREGAR DADOS AO ABRIR A PÁGINA
mostrarProdutos();
mostrarUsuarios();

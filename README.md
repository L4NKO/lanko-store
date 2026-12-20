# 🛍️ LANKO STORE — Sistema de E-commerce

A **LANKO STORE** é um projeto fictício de e-commerce desenvolvido como parte das atividades práticas da graduação em Análise e Desenvolvimento de Sistemas.

O projeto começou como uma aplicação Front-end e evoluiu para um MVP (Minimum Viable Product), com integração entre interface, servidor e banco de dados.

O objetivo é aplicar conhecimentos de desenvolvimento Web, organização de código, manipulação do DOM, comunicação entre Front-end e Back-end, operações com banco de dados e regras de negócio.

---

## 🚀 Demonstração

🌐 **Site original:** https://l4nko.github.io/lanko-store/

🌐 **MVP:** https://l4nko.github.io/lanko-store/frontend/

**Observação:** a versão online do MVP apresenta a interface. Para utilizar os cadastros e consultas integrados ao banco de dados, é necessário executar o Back-end localmente.

---

## 💻 Tecnologias utilizadas

### Front-end
- HTML5: estruturação da interface.
- CSS3: estilização e responsividade.
- JavaScript: manipulação do DOM e eventos.
- Fetch API: comunicação com o servidor.
- Async/Await: operações assíncronas.

### Back-end
- Node.js: ambiente de execução JavaScript.
- Express: criação do servidor e das rotas da API.
- MySQL2: conexão e comunicação com o banco de dados.
- BcryptJS: proteção das senhas por meio de hash.
- CORS: controle de acesso entre aplicações.
- Dotenv: gerenciamento das variáveis de ambiente.

### Banco de dados e ferramentas
- MySQL: armazenamento dos dados.
- MySQL Workbench: gerenciamento e consulta do banco.
- Visual Studio Code: ambiente de desenvolvimento.
- Git e GitHub: versionamento e hospedagem do projeto.
- Figma: prototipação da interface original.

---

## ⚙️ Funcionalidades do MVP

### 👤 Cadastro de usuários
- Cadastro de usuários com nome, e-mail e senha.
- Validação dos campos obrigatórios.
- Verificação de e-mails já cadastrados.
- Armazenamento das senhas utilizando hash com bcrypt.

### 🔎 Consulta de usuários
- Listagem dos usuários cadastrados no banco de dados.
- Exibição de nome e e-mail.
- Senhas não são exibidas nas consultas.

### 📦 Cadastro de produtos
- Cadastro de produtos com nome, categoria, preço e estoque.
- Associação dos produtos às categorias cadastradas no banco.
- Validação de preço positivo.
- Validação de estoque inteiro e não negativo.

### 📋 Consulta de produtos
- Listagem dos produtos armazenados no MySQL.
- Exibição de nome, categoria, preço e estoque.

### 🗄️ Integração com banco de dados
O sistema utiliza o MySQL para armazenar e consultar informações de usuários, produtos e categorias.

As operações são realizadas por meio de rotas da API desenvolvida com Node.js e Express.

---

## 📏 Regras de negócio implementadas

1. Não permitir o cadastro de usuários com e-mails já existentes.
2. Não permitir o cadastro de produtos com preço igual ou inferior a zero.
3. Não permitir estoque negativo ou com valores decimais.
4. Não permitir o cadastro de produtos com categorias inexistentes.
5. Os campos obrigatórios devem ser preenchidos.

---

## 📁 Estrutura do projeto

```text
lanko-store/
├── index.html
├── css/
├── js/
├── images/
│
├── frontend/
│   ├── index.html
│   ├── css/
│   │   └── style.css
│   └── js/
│       └── script.js
│
├── backend/
│   ├── server.js
│   ├── package.json
│   ├── package-lock.json
│   └── .env
│
├── .gitignore
└── README.md
```

O projeto mantém a versão original da loja na raiz e a nova aplicação MVP dentro da pasta `frontend`.

O Back-end fica organizado separadamente na pasta `backend`.

**Observação:** o arquivo `.env` contém configurações locais e não deve ser publicado no GitHub.

---

## ▶️ Como executar o projeto

### 1. Pré-requisitos

- Node.js e npm instalados.
- MySQL instalado e em execução.
- Visual Studio Code.

### 2. Configurar o banco de dados

Crie ou importe o banco de dados `lanko_store` no MySQL, utilizando a estrutura desenvolvida nas atividades anteriores.

### 3. Configurar o Back-end

Abra o terminal na pasta `backend` e execute:

```bash
npm install
```

Configure o arquivo `.env` com os dados de conexão do MySQL:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=sua_senha
DB_NAME=lanko_store
DB_PORT=3306
```

### 4. Iniciar o servidor

Ainda na pasta `backend`, execute:

```bash
node server.js
```

O servidor será iniciado em:

```text
http://localhost:3002
```

### 5. Abrir o Front-end

Abra a pasta `frontend` no Visual Studio Code e execute o arquivo `index.html` utilizando a extensão Live Server.

Com o servidor e o MySQL em execução, será possível realizar cadastros e consultas pelo sistema.

---

## 🧹 Boas práticas aplicadas

- Separação entre Front-end e Back-end.
- Organização dos arquivos em pastas específicas.
- Utilização de nomes claros para variáveis e funções.
- Validação de dados antes das operações.
- Utilização de consultas SQL parametrizadas.
- Tratamento de erros com try/catch.
- Proteção de senhas com bcrypt.
- Uso de variáveis de ambiente para configurações sensíveis.

---

## 📌 Melhorias futuras

- Implementar carrinho de compras funcional.
- Desenvolver autenticação e login de usuários.
- Implementar edição e exclusão de produtos.
- Criar filtros e pesquisa de produtos.
- Implementar controle de pedidos.
- Publicar o Back-end em um serviço de hospedagem.
- Melhorar a experiência de navegação.

---

## 👨‍💻 Autor

Desenvolvido por **Alan Camargo**, estudante de Análise e Desenvolvimento de Sistemas, com foco em desenvolvimento Web e Front-end.

**GitHub:** https://github.com/L4NKO

---

⭐ Projeto desenvolvido para fins educacionais e aprimoramento das habilidades em desenvolvimento de sistemas Web.
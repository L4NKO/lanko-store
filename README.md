# 🛍️ LANKO STORE — Sistema de E-commerce

A **LANKO STORE** é um projeto fictício de e-commerce desenvolvido como parte das atividades práticas da graduação em Análise e Desenvolvimento de Sistemas.

O projeto começou como uma aplicação Front-end e evoluiu para um MVP (Minimum Viable Product), com integração entre interface, servidor e banco de dados.

O objetivo é aplicar conhecimentos de desenvolvimento Web, organização de código, manipulação do DOM, comunicação entre Front-end e Back-end, operações com banco de dados e regras de negócio.

### Objetivo e problema resolvido

O sistema tem como objetivo demonstrar uma solução simplificada para o gerenciamento de uma loja virtual, permitindo cadastrar usuários e produtos e consultar as informações armazenadas no banco de dados.

O projeto busca demonstrar como a tecnologia pode facilitar a organização de produtos e informações de clientes em um ambiente de comércio eletrônico.

### Público-alvo

O sistema foi desenvolvido pensando em pequenos lojistas e administradores de lojas virtuais que necessitam de uma aplicação básica para organizar informações de usuários e produtos.

---

## 🚀 Demonstração

🌐 **Site original:** https://l4nko.github.io/lanko-store/

🌐 **MVP:** https://l4nko.github.io/lanko-store/frontend/

**Repositório GitHub:** https://github.com/L4NKO/lanko-store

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

| Código | Regra de negócio |
|---|---|
| RN01 | Não permitir o cadastro de usuários com e-mails já existentes. |
| RN02 | Não permitir o cadastro de produtos com preço igual ou inferior a zero. |
| RN03 | Não permitir estoque negativo ou com valores decimais. |
| RN04 | Não permitir o cadastro de produtos com categorias inexistentes. |
| RN05 | Exigir o preenchimento dos campos obrigatórios para realizar os cadastros. |

As validações são realizadas na interface e, conforme a regra, também no Back-end, evitando que dados inválidos sejam armazenados no banco.

---

## 🏗️ Arquitetura do sistema

O projeto utiliza uma arquitetura dividida em três partes:

- **Front-end:** responsável pela interface e interação com o usuário.
- **Back-end:** responsável por receber as requisições, validar os dados e executar as operações.
- **Banco de dados:** responsável por armazenar as informações de usuários, produtos e categorias.

A comunicação entre o Front-end e o Back-end ocorre por meio de requisições HTTP utilizando a Fetch API. O servidor utiliza o Express para disponibilizar as rotas da API e o MySQL2 para acessar o banco de dados MySQL.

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
│   └── .env (criado localmente)
│
├── database/
│   └── lanko_store.sql
│
├── .gitignore
└── README.md
```

O projeto mantém a versão original da loja na raiz e a nova aplicação MVP dentro da pasta `frontend`.

O Back-end fica organizado separadamente na pasta `backend`, enquanto o script de criação do banco de dados está na pasta `database`.

**Observação:** o arquivo `.env` contém configurações locais e não deve ser publicado no GitHub. Ele deve ser criado pelo usuário durante a configuração do projeto.

---

## ▶️ Como executar o projeto

### 1. Pré-requisitos

- Node.js e npm instalados.
- MySQL instalado e em execução.
- Visual Studio Code.
- Navegador atualizado.
- Extensão Live Server no Visual Studio Code.

### 2. Baixar o projeto

Clone o repositório do GitHub:

```bash
git clone https://github.com/L4NKO/lanko-store.git
```

Entre na pasta do projeto:

```bash
cd lanko-store
```

### 3. Configurar o banco de dados

O projeto utiliza o banco de dados `lanko_store`.

O script SQL está localizado em:

```text
database/lanko_store.sql
```

Para configurar o banco:

1. Abra o MySQL Workbench.
2. Abra o arquivo `database/lanko_store.sql`.
3. Execute o script em um ambiente de banco de dados novo.
4. O script cria o banco, as nove tabelas e as três categorias iniciais.

**Atenção:** o script contém comandos de exclusão e recriação das tabelas. Não deve ser executado sobre um banco existente que contenha dados que precisam ser preservados.

### 4. Configurar o Back-end

Abra o terminal na pasta `backend`:

```bash
cd backend
```

Instale as dependências:

```bash
npm install
```

Crie o arquivo `.env` dentro da pasta `backend` com os dados de conexão do MySQL:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=sua_senha
DB_NAME=lanko_store
DB_PORT=3306
```

Substitua `sua_senha` pela senha configurada no MySQL.

### 5. Iniciar o servidor

Ainda na pasta `backend`, execute:

```bash
node server.js
```

O servidor será iniciado em:

```text
http://localhost:3002
```

### 6. Abrir o Front-end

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
- Controle de versão utilizando Git.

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
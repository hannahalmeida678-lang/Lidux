# Lidux

**Plataforma de recomendação de sites brasileiros de Desenvolvimento de Sistemas e Eletroeletrônica que utilizam gamificação.**

## Sobre o projeto

O Lidux é um projeto integrador desenvolvido com o objetivo de reunir e recomendar sites brasileiros que utilizam recursos interativos e elementos de gamificação para facilitar o aprendizado nas áreas de Desenvolvimento de Sistemas e Eletroeletrônica.

A plataforma permite que os usuários conheçam ferramentas educacionais, encontrem simuladores, explorem jogos e compartilhem sugestões de sites relacionados às áreas propostas.

## Objetivos

- Reunir sites brasileiros que auxiliam no aprendizado de Desenvolvimento de Sistemas e Eletroeletrônica.
- Incentivar o aprendizado por meio de jogos, desafios e simuladores.
- Facilitar a busca por ferramentas educacionais.
- Permitir o cadastro de novos jogos educativos.
- Receber sugestões de novos sites.
- Oferecer um ambiente organizado e acessível para estudantes.

## Tecnologias utilizadas

### Front-end
- HTML5
- CSS3
- JavaScript

### Back-end
- Node.js
- Express.js
- API REST
- JSON Web Token (JWT)

### Banco de dados
- PostgreSQL: utilizado na estrutura de cadastro de usuários em PHP.
- Banco utilizado pela API de jogos: verificar a configuração em `Backend/config/database.js`.

## Estrutura do projeto

```text
Lidux/
│
├── Backend/
│   │
│   ├── config/
│   │   └── database.js
│   │
│   ├── models/
│   │   └── Lidux.js
│   │
│   ├── routes/
│   │   ├── Auth.js
│   │   └── jogosRoutes.js
│   │
│   ├── cadastro.php
│   ├── lidux.php
│   ├── logout.php
│   ├── server.js
│   ├── usuario.sql
│   ├── Schema.sql
│   └── .env
│
└── frontEnd/
    │
    ├── index.php
    ├── script.js
    └── style.css
```

## Funcionalidades

### Recomendações

Apresenta sites e plataformas educacionais indicados para estudantes das áreas de Desenvolvimento de Sistemas e Eletroeletrônica.

Entre os recursos apresentados estão simuladores, jogos educativos e plataformas de aprendizagem.

### Cadastro de jogos

Permite cadastrar jogos educativos informando:

- Nome do jogo.
- Descrição.
- Categoria.
- Idade mínima.
- Idade máxima.
- Nível de dificuldade.
- Link de imagem.
- Link do jogo.

### Gerenciamento de jogos

A API permite realizar operações de gerenciamento dos registros:

- **Create:** cadastrar novos jogos.
- **Read:** listar jogos cadastrados.
- **Update:** editar registros existentes.
- **Delete:** excluir registros.

Essas operações seguem o modelo CRUD.

### Sugestões

Área destinada ao envio de recomendações de novos sites, com informações sobre o nome, link, categoria e recursos de gamificação.

### Suporte

Apresenta perguntas frequentes e um formulário de contato para dúvidas e problemas relacionados à plataforma.

## API de jogos

O backend utiliza Node.js e Express para disponibilizar uma API REST.

**Endereço local da API:**

```text
http://localhost:3000/jogos
```

### Operações disponíveis

| Método HTTP | Operação | Descrição |
|---|---|---|
| GET | Listar | Consulta os jogos cadastrados |
| POST | Cadastrar | Adiciona um novo jogo |
| PUT | Atualizar | Altera um jogo existente |
| DELETE | Excluir | Remove um jogo existente |

As operações individuais utilizam o identificador do jogo na URL.

## Autenticação

O projeto possui uma estrutura de autenticação baseada em JSON Web Token (JWT).

O middleware de autenticação verifica o token enviado no cabeçalho HTTP `Authorization`, permitindo ou bloqueando o acesso às rotas protegidas.

O projeto também possui uma estrutura de cadastro de usuários em PHP, utilizando PostgreSQL e `password_hash()` para armazenar senhas com segurança.

**Observação:** a integração completa entre o cadastro em PHP, o login, o JWT e o logout no Node.js ainda precisa ser finalizada.

## Como executar o projeto

### 1. Instalar as dependências

Abra o terminal na pasta `Backend` e execute:

```bash
npm install
```

Caso o arquivo `package.json` ainda não esteja configurado, será necessário inicializar o projeto e instalar as dependências utilizadas pelo servidor.

### 2. Configurar as variáveis de ambiente

Crie um arquivo `.env` dentro da pasta `Backend`.

Exemplo de configuraçã

```env
PORT=3000
JWT_SECRET=sua_chave_secreta
```

Inclua também as variáveis necessárias para a conexão com o banco de dados, conforme a implementação de `config/database.js`.

Não compartilhe senhas ou chaves secretas em repositórios públicos.

### 3. Iniciar o servidor

No terminal, dentro da pasta `Backend`, execute:

```bash
node server.js
```

Se estiver tudo configurado corretamente, será exibida a mensagem:

```text
Servidor rodando em http://localhost:3000
```

### 4. Acessar o projeto

O front-end precisa ser servido por um servidor compatível com sua configuração.

Como existem arquivos PHP no projeto, eles precisam ser executados por um servidor PHP, como Apache com PHP instalado. O servidor Express atual não executa arquivos PHP automaticamente.

## Segurança

O projeto utiliza ou prevê os seguintes recursos:

- Validação de dados recebidos.
- Verificação de tokens JWT.
- Proteção de rotas por middleware.
- Armazenamento de senhas com hash.
- Uso de variáveis de ambiente para informações sensíveis.
- Consultas parametrizadas no cadastro PHP para reduzir riscos de SQL Injection.

## Organização e desenvolvimento

O projeto está dividido em duas partes principais:

- **Front-end:** responsável pela interface e interação com o usuário.
- **Back-end:** responsável pelo processamento das requisições, gerenciamento dos jogos e comunicação com o banco de dados.

## Projeto Integrador

**Lidux**  
Projeto Integrador do curso Técnico em Desenvolvimento de Sistemas.

O projeto busca aproximar estudantes de ferramentas educacionais que tornam o aprendizado mais interativo, dinâmico e acessível.

---

*Lidux: descubra, explore e aprenda de forma interativa!*

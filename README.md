# Lidux

**Cadastro de jogos educativos** — projeto integrador com frontend em HTML/CSS/JavaScript e API REST em Node.js, Express e MongoDB.

## Funcionalidades

- Página principal com as abas **Recomendações**, **Cadastrar**, **Sugestões** e **Suporte**.
- Cadastrar jogos educativos.
- Listar os jogos cadastrados.
- Editar um jogo existente.
- Apagar um jogo.
- Buscar e filtrar os jogos cadastrados.

Cada jogo possui: nome, descrição, categoria, idade mínima, idade máxima, dificuldade, imagem (URL) e link.

## Onde ver os sites

Na aba **Recomendações**:

- **Cadastrados no sistema:** jogos gravados no MongoDB pelo formulário da aba Cadastrar.
- **Indicados pela equipe:** sites já incluídos fixos na página (`frontENd/index.html`):
  - Curvo Studio – Motor de indução trifásico
  - Cubit – Simuladores
  - CodeTrail
  - Ensino Social – Programar
  - Minike Games – Code Quest

Esses cinco sites não precisam ser cadastrados novamente. Eles já aparecem na página e podem ser editados diretamente no `index.html`, se necessário.

## Estrutura do projeto

```text
Lidux/
├── Backend/
│   ├── config/
│   │   └── database.js
│   ├── models/
│   │   └── Jogo.js
│   ├── routes/
│   │   └── jogosRoutes.js
│   ├── .env
│   ├── .gitignore
│   ├── package.json
│   └── server.js
│
└── frontENd/
    ├── index.html
    ├── Script.js
    └── style.css
```

## Como executar

### 1. Instalar as dependências

No terminal, dentro da pasta `Backend`:

```bash
npm install
```

### 2. Configurar o `.env`

Crie o arquivo `Backend/.env` com:

```env
PORT=3001
MONGO_URI=sua_string_de_conexao_do_mongodb
```

A porta informada em `PORT` deve ser a mesma usada em `frontENd/Script.js` (`const API_URL = 'http://localhost:3001/jogos'`).

### 3. Iniciar o backend

```bash
npm start
```

Se estiver tudo certo, aparecerá:

```text
MongoDB conectado com sucesso!
Servidor rodando em http://localhost:3001
```

### 4. Abrir o frontend

Abra o arquivo `frontENd/index.html` no navegador (ou use a extensão Live Server).

## API

Base: `http://localhost:3001/jogos`

| Método | Rota | Ação |
|---|---|---|
| GET | `/jogos` | Lista os jogos |
| POST | `/jogos` | Cadastra um jogo |
| PUT | `/jogos/:id` | Atualiza um jogo |
| DELETE | `/jogos/:id` | Apaga um jogo |

Exemplo de corpo para `POST` e `PUT`:

```json
{
  "nome": "Matemática Divertida",
  "descricao": "Aprenda operações matemáticas brincando.",
  "categoria": "Matemática",
  "idadeMinima": 8,
  "idadeMaxima": 10,
  "dificuldade": "Fácil",
  "imagem": "https://exemplo.com/imagem.jpg",
  "link": "https://exemplo.com/jogo"
}
```

## Tecnologias

- HTML5, CSS3 e JavaScript
- Node.js e Express
- MongoDB e Mongoose

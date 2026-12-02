// Deve ser a mesma porta configurada em Backend/.env (PORT).
const API_URL = 'http://localhost:3001/jogos';

const formJogo = document.getElementById('formJogo');
const listaJogos = document.getElementById('listaJogos');
const mensagem = document.getElementById('mensagem');
const jogoId = document.getElementById('jogoId');
const btnSalvar = document.getElementById('btnSalvar');
const btnCancelar = document.getElementById('btnCancelar');

const campoBusca = document.getElementById('busca');
const filtroCategoria = document.getElementById('filtroCategoria');

let jogos = [];

// ------------------------------------------------------------
// Utilidades
// ------------------------------------------------------------

function escapar(texto) {
  return String(texto ?? '').replace(/[&<>"']/g, (caractere) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  })[caractere]);
}

function linkSeguro(url) {
  try {
    const endereco = new URL(url);

    if (endereco.protocol === 'http:' || endereco.protocol === 'https:') {
      return escapar(endereco.href);
    }
  } catch (erro) {
    return '';
  }

  return '';
}

function mostrarMensagem(texto, sucesso = true) {
  mensagem.textContent = texto;
  mensagem.style.color = sucesso ? '#1e8449' : '#c0392b';
}

function abrirCadastro() {
  const aba2 = document.getElementById('aba2');

  if (aba2) {
    aba2.checked = true;
  }
}

async function lerResposta(resposta) {
  const texto = await resposta.text();

  if (!texto) return {};

  try {
    return JSON.parse(texto);
  } catch (erro) {
    return { erro: 'Resposta inválida do servidor.' };
  }
}

function limparFormulario() {
  formJogo.reset();
  jogoId.value = '';
  btnSalvar.textContent = 'Cadastrar jogo';
  btnCancelar.hidden = true;
}

// ------------------------------------------------------------
// Listagem
// ------------------------------------------------------------

async function carregarJogos() {
  try {
    const resposta = await fetch(API_URL);

    if (!resposta.ok) {
      throw new Error('Não foi possível carregar os jogos.');
    }

    jogos = await resposta.json();
    mostrarJogos();
  } catch (erro) {
    console.error('Erro ao carregar jogos:', erro);
    listaJogos.innerHTML =
      '<p>Erro ao carregar os jogos. Verifique se o backend está rodando.</p>';
  }
}

function mostrarJogos() {
  if (jogos.length === 0) {
    listaJogos.innerHTML = '<p>Nenhum jogo cadastrado ainda.</p>';
    return;
  }

  const busca = (campoBusca?.value || '').toLowerCase().trim();
  const categoriaSelecionada = filtroCategoria?.value || '';

  const jogosFiltrados = jogos.filter((jogo) => {
    const nome = (jogo.nome || '').toLowerCase();

    const correspondeNome = nome.includes(busca);
    const correspondeCategoria =
      !categoriaSelecionada || jogo.categoria === categoriaSelecionada;

    return correspondeNome && correspondeCategoria;
  });

  if (jogosFiltrados.length === 0) {
    listaJogos.innerHTML = '<p>Nenhum jogo encontrado.</p>';
    return;
  }

  listaJogos.innerHTML = jogosFiltrados
    .map((jogo) => {
      const imagem = linkSeguro(jogo.imagem);
      const link = linkSeguro(jogo.link);

      return `
        <div class="card" data-id="${escapar(jogo._id)}">
          <h3>${escapar(jogo.nome)}</h3>

          ${imagem ? `
            <img src="${imagem}" alt="${escapar(jogo.nome)}">
          ` : ''}

          <p>
            <span class="categoria">${escapar(jogo.categoria)}</span>
          </p>

          <p>${escapar(jogo.descricao)}</p>

          <p>
            <strong>Idade:</strong>
            ${escapar(jogo.idadeMinima)} a ${escapar(jogo.idadeMaxima)} anos
          </p>

          <p>
            <strong>Dificuldade:</strong>
            ${escapar(jogo.dificuldade)}
          </p>

          ${link ? `
            <p>
              <a href="${link}" target="_blank" rel="noopener noreferrer">
                Visitar jogo
              </a>
            </p>
          ` : ''}

          <button class="botao editar" type="button">Editar</button>
          <button class="botao apagar" type="button">Apagar</button>
        </div>
      `;
    })
    .join('');
}

// ------------------------------------------------------------
// Cadastrar / editar
// ------------------------------------------------------------

formJogo.addEventListener('submit', async function (event) {
  event.preventDefault();

  const dados = {
    nome: document.getElementById('nome').value.trim(),
    descricao: document.getElementById('descricao').value.trim(),
    categoria: document.getElementById('categoria').value,
    idadeMinima: Number(document.getElementById('idadeMinima').value),
    idadeMaxima: Number(document.getElementById('idadeMaxima').value),
    dificuldade: document.getElementById('dificuldade').value,
    imagem: document.getElementById('imagem').value.trim(),
    link: document.getElementById('link').value.trim()
  };

  if (dados.idadeMinima > dados.idadeMaxima) {
    mostrarMensagem(
      'A idade mínima não pode ser maior que a idade máxima.',
      false
    );
    return;
  }

  const id = jogoId.value;
  const url = id ? `${API_URL}/${encodeURIComponent(id)}` : API_URL;

  try {
    const resposta = await fetch(url, {
      method: id ? 'PUT' : 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(dados)
    });

    const resultado = await lerResposta(resposta);

    if (!resposta.ok) {
      throw new Error(resultado.erro || 'Erro ao salvar o jogo.');
    }

    mostrarMensagem(
      id ? 'Jogo atualizado com sucesso!' : 'Jogo cadastrado com sucesso!'
    );

    limparFormulario();
    await carregarJogos();
  } catch (erro) {
    console.error('Erro ao salvar:', erro);

    mostrarMensagem(
      erro instanceof TypeError
        ? 'Não foi possível conectar ao servidor. Verifique se o backend está rodando.'
        : erro.message,
      false
    );
  }
});

// ------------------------------------------------------------
// Ações dos cards (editar / apagar)
// ------------------------------------------------------------

listaJogos.addEventListener('click', async function (event) {
  const botao = event.target.closest('button');

  if (!botao) return;

  const card = botao.closest('.card');

  if (!card) return;

  const id = card.dataset.id;
  const jogo = jogos.find((item) => item._id === id);

  if (!jogo) return;

  if (botao.classList.contains('editar')) {
    jogoId.value = jogo._id;
    document.getElementById('nome').value = jogo.nome || '';
    document.getElementById('descricao').value = jogo.descricao || '';
    document.getElementById('categoria').value = jogo.categoria || '';
    document.getElementById('idadeMinima').value = jogo.idadeMinima ?? '';
    document.getElementById('idadeMaxima').value = jogo.idadeMaxima ?? '';
    document.getElementById('dificuldade').value = jogo.dificuldade || '';
    document.getElementById('imagem').value = jogo.imagem || '';
    document.getElementById('link').value = jogo.link || '';

    btnSalvar.textContent = 'Salvar alterações';
    btnCancelar.hidden = false;

    mostrarMensagem('Editando: ' + jogo.nome);

    abrirCadastro();
    formJogo.scrollIntoView({ behavior: 'smooth', block: 'start' });
    return;
  }

  if (botao.classList.contains('apagar')) {
    const confirmar = confirm(`Tem certeza que deseja apagar "${jogo.nome}"?`);

    if (!confirmar) return;

    try {
      const resposta = await fetch(
        `${API_URL}/${encodeURIComponent(id)}`,
        { method: 'DELETE' }
      );

      const resultado = await lerResposta(resposta);

      if (!resposta.ok) {
        throw new Error(resultado.erro || 'Erro ao apagar o jogo.');
      }

      mostrarMensagem('Jogo apagado com sucesso!');
      await carregarJogos();
    } catch (erro) {
      console.error('Erro ao apagar:', erro);

      mostrarMensagem(
        erro instanceof TypeError
          ? 'Não foi possível conectar ao servidor. Verifique se o backend está rodando.'
          : erro.message,
        false
      );
    }
  }
});

// ------------------------------------------------------------
// Cancelar edição
// ------------------------------------------------------------

btnCancelar.addEventListener('click', function () {
  limparFormulario();
  mostrarMensagem('Edição cancelada.');
});

// ------------------------------------------------------------
// Filtros da aba Recomendações
// ------------------------------------------------------------

if (campoBusca) {
  campoBusca.addEventListener('input', mostrarJogos);
}

if (filtroCategoria) {
  filtroCategoria.addEventListener('change', mostrarJogos);
}

// ------------------------------------------------------------
// Inicialização
// ------------------------------------------------------------

carregarJogos();

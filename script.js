const API_URL = 'https://tech4me-alunos.fly.dev/alunos';

const listarBtn = document.getElementById('listarAlunosBtn');
const buscarBtn = document.getElementById('buscarBtn');
const tabela = document.getElementById('tabelaAlunos');
const form = document.getElementById('cadastroForm');
const turmaSelect = document.getElementById('turmaSelect');

// Listar todos os alunos
listarBtn.addEventListener('click', listarAlunos);

function listarAlunos() {
  fetch(API_URL)
    .then(res => res.json())
    .then(data => {
      preencherTabela(data);
    })
    .catch(error => {
      console.error("Erro ao listar alunos:", error);
      alert("Erro ao listar alunos.");
    });
}

// Buscar aluno por nome
buscarBtn.addEventListener('click', () => {
  const nome = document.getElementById('buscarNome').value.trim();
  if (!nome) return;

  fetch(`${API_URL}/buscar?nome=${encodeURIComponent(nome)}`)
    .then(res => res.json())
    .then(data => {
      preencherTabela(Array.isArray(data) ? data : [data]);
    })
    .catch(() => alert('Aluno não encontrado.'));
});

// Filtrar por turma
turmaSelect.addEventListener('change', () => {
  const turma = turmaSelect.value;
  if (!turma) return;

  fetch(`${API_URL}/turma/${encodeURIComponent(turma)}`)
    .then(res => res.json())
    .then(data => {
      preencherTabela(data);
    })
    .catch(() => alert('Erro ao buscar por turma.'));
});

// Cadastrar novo aluno
form.addEventListener('submit', (e) => {
  e.preventDefault();

  const nome = document.getElementById('nome').value.trim();
  const turma = document.getElementById('turma').value.trim();
  const matricula = document.getElementById('matricula').value.trim();

  if (!nome || !turma || !matricula) {
    alert('Preencha todos os campos!');
    return;
  }

  const novoAluno = { nome, turma, matricula };

  fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(novoAluno)
  })
    .then(async response => {
      const text = await response.text();
      console.log("Resposta da API:", "Status:", response.status, "| Body:", text);

      if (!response.ok) {
        throw new Error(`Erro ${response.status}: ${text}`);
      }

      return JSON.parse(text);
    })
    .then(data => {
      alert('Aluno cadastrado com sucesso!');
      form.reset();
      listarAlunos();
    })
    .catch(error => {
      console.error("Erro ao cadastrar:", error);
      alert('Erro ao cadastrar aluno. Veja o console.');
    });
});

// Deletar aluno
function deletarAluno(matricula) {
  fetch(`${API_URL}/${encodeURIComponent(matricula)}`, {
    method: 'DELETE'
  })
    .then(res => {
      if (!res.ok) throw new Error("Erro ao deletar.");
      return res.text();
    })
    .then(() => {
      alert('Aluno deletado.');
      listarAlunos();
    })
    .catch(error => {
      console.error("Erro ao deletar:", error);
      alert('Erro ao deletar aluno.');
    });
}

// Preencher tabela
function preencherTabela(alunos) {
  tabela.innerHTML = '';

  alunos.forEach(aluno => {
    const tr = document.createElement('tr');

    tr.innerHTML = `
      <td>${aluno.nome}</td>
      <td>${aluno.turma}</td>
      <td>${aluno.matricula}</td>
      <td><button class="deletar" onclick="deletarAluno('${aluno.matricula}')">Deletar</button></td>
    `;

    tabela.appendChild(tr);
  });
}

}

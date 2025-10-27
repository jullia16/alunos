class Aluno {
  constructor(nome, idade, curso, notaFinal) {
    this.nome = nome;
    this.idade = parseInt(idade);
    this.curso = curso;
    this.notaFinal = parseFloat(notaFinal);
  }

  isAprovado() {
    return this.notaFinal >= 7;
  }

  toString() {
    return `${this.nome} (${this.curso}) - Nota: ${this.notaFinal}`;
  }
}

const form = document.getElementById('form-aluno');
const tabela = document.getElementById('tabela-alunos').querySelector('tbody');
const relatoriosDiv = document.createElement('div');
relatoriosDiv.id = 'relatorios';
document.body.appendChild(relatoriosDiv);

let alunos = JSON.parse(localStorage.getItem('alunos'))?.map(a => new Aluno(a.nome, a.idade, a.curso, a.notaFinal)) || [];
let editIndex = null;

const salvarNoLocalStorage = () => {
  localStorage.setItem('alunos', JSON.stringify(alunos));
};

const renderTabela = () => {
  tabela.innerHTML = '';
  alunos.forEach((aluno, index) => {
    const row = tabela.insertRow();
    row.insertCell(0).innerText = aluno.nome;
    row.insertCell(1).innerText = aluno.idade;
    row.insertCell(2).innerText = aluno.curso;
    row.insertCell(3).innerText = aluno.notaFinal;

    const acoes = row.insertCell(4);
    const btnEditar = document.createElement('button');
    btnEditar.textContent = 'Editar';
    btnEditar.onclick = () => editarAluno(index);

    const btnExcluir = document.createElement('button');
    btnExcluir.textContent = 'Excluir';
    btnExcluir.onclick = () => excluirAluno(index);

    acoes.appendChild(btnEditar);
    acoes.appendChild(btnExcluir);
  });
};

form.onsubmit = (event) => {
  event.preventDefault();

  const nome = document.getElementById('nome').value;
  const idade = document.getElementById('idade').value;
  const curso = document.getElementById('curso').value;
  const nota = document.getElementById('nota').value;

  if (!nome || !idade || !curso || !nota) {
    alert('Preencha todos os campos!');
    return;
  }

  if (editIndex === null) {
    alunos.push(new Aluno(nome, idade, curso, nota));
    alert('Aluno cadastrado com sucesso!');
  } else {
    alunos[editIndex] = new Aluno(nome, idade, curso, nota);
    editIndex = null;
    alert('Aluno atualizado!');
  }

  salvarNoLocalStorage();
  form.reset();
  renderTabela();
  gerarRelatorios();
};

const editarAluno = (index) => {
  const aluno = alunos[index];
  document.getElementById('nome').value = aluno.nome;
  document.getElementById('idade').value = aluno.idade;
  document.getElementById('curso').value = aluno.curso;
  document.getElementById('nota').value = aluno.notaFinal;
  editIndex = index;
};

const excluirAluno = (index) => {
  if (confirm('Deseja realmente excluir este aluno?')) {
    alunos.splice(index, 1);
    salvarNoLocalStorage();
    renderTabela();
    gerarRelatorios();
    alert('Aluno excluído!');
  }
};

const gerarRelatorios = () => {
  relatoriosDiv.innerHTML = `
    <h3>Relatórios</h3>
    <button id="btnAprovados">Listar Aprovados</button>
    <button id="btnMediaNotas">Média das Notas</button>
    <button id="btnMediaIdades">Média das Idades</button>
    <button id="btnOrdemAlfabetica">Ordem Alfabética</button>
    <button id="btnQtdCurso">Quantidade por Curso</button>
    <div id="resultado"></div>
  `;

  const resultado = document.getElementById('resultado');

  document.getElementById('btnAprovados').onclick = () => {
    const aprovados = alunos.filter(a => a.isAprovado());
    resultado.innerHTML = aprovados.length
      ? aprovados.map(a => a.toString()).join('<br>')
      : 'Nenhum aluno aprovado.';
  };

  document.getElementById('btnMediaNotas').onclick = () => {
    if (alunos.length === 0) return (resultado.innerHTML = 'Nenhum aluno cadastrado.');
    const mediaNotas = alunos.reduce((acc, a) => acc + a.notaFinal, 0) / alunos.length;
    resultado.innerHTML = `Média das notas finais: ${mediaNotas.toFixed(2)}`;
  };

  document.getElementById('btnMediaIdades').onclick = () => {
    if (alunos.length === 0) return (resultado.innerHTML = 'Nenhum aluno cadastrado.');
    const mediaIdades = alunos.reduce((acc, a) => acc + a.idade, 0) / alunos.length;
    resultado.innerHTML = `Média das idades: ${mediaIdades.toFixed(1)}`;
  };

  document.getElementById('btnOrdemAlfabetica').onclick = () => {
    const nomes = alunos.map(a => a.nome).sort();
    resultado.innerHTML = nomes.length ? nomes.join('<br>') : 'Nenhum aluno cadastrado.';
  };

  document.getElementById('btnQtdCurso').onclick = () => {
    if (alunos.length === 0) return (resultado.innerHTML = 'Nenhum aluno cadastrado.');
    const qtdPorCurso = {};
    alunos.forEach(a => {
      qtdPorCurso[a.curso] = (qtdPorCurso[a.curso] || 0) + 1;
    });
    resultado.innerHTML = Object.entries(qtdPorCurso)
      .map(([curso, qtd]) => `${curso}: ${qtd} aluno(s)`)
      .join('<br>');
  };
};

renderTabela();
gerarRelatorios();

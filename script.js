class Aluno {
  constructor(nome, idade, curso, notaFinal) {
    this.nome = nome;
    this.idade = idade;
    this.curso = curso;
    this.notaFinal = parseFloat(notaFinal);
  }

  isAprovado = () => this.notaFinal >= 7;

  toString = () => `${this.nome} (${this.curso}) - Nota: ${this.notaFinal}`;
}

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById('form-aluno');
  const tabela = document.getElementById('tabela-alunos').querySelector('tbody');
  const btnCadastrar = document.getElementById('btnCadastrar');

  let alunos = (JSON.parse(localStorage.getItem('alunos')) || []).map(
    a => new Aluno(a.nome, a.idade, a.curso, a.notaFinal)
  );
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
      row.insertCell(4).innerText = aluno.isAprovado() ? "Aprovado" : "Reprovado";

      const acoes = row.insertCell(5);
      const btnEditar = document.createElement('button');
      btnEditar.textContent = 'Editar';
      btnEditar.addEventListener('click', () => editarAluno(index));

      const btnExcluir = document.createElement('button');
      btnExcluir.textContent = 'Excluir';
      btnExcluir.addEventListener('click', () => excluirAluno(index));

      acoes.appendChild(btnEditar);
      acoes.appendChild(btnExcluir);
    });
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
    if (confirm('Tem certeza que deseja excluir este aluno?')) {
      alunos.splice(index, 1);
      salvarNoLocalStorage();
      renderTabela();
      alert("Aluno excluído com sucesso!");
    }
  };

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const nome = document.getElementById('nome').value.trim();
    const idade = document.getElementById('idade').value;
    const curso = document.getElementById('curso').value;
    const notaFinal = document.getElementById('nota').value;

    if (!nome || !idade || !notaFinal) {
      alert("Preencha todos os campos!");
      return;
    }

    const novoAluno = new Aluno(nome, idade, curso, notaFinal);

    if (editIndex === null) {
      alunos.push(novoAluno);
      alert(`Aluno ${novoAluno.nome} cadastrado com sucesso!`);
    } else {
      alunos[editIndex] = novoAluno;
      alert(`Dados do aluno ${novoAluno.nome} atualizados com sucesso!`);
      editIndex = null;
    }

    salvarNoLocalStorage();
    form.reset();
    renderTabela();
  });


  renderTabela();
});

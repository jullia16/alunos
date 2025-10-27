// Classe Aluno
class Aluno {
  constructor(nome, idade, curso, notaFinal) {
    this.nome = nome;
    this.idade = idade;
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

// Código principal
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById('form-aluno');
  const tabela = document.getElementById('tabela-alunos').querySelector('tbody');

  // Carrega os alunos do localStorage (recriando as instâncias da classe Aluno)
  let alunos = (JSON.parse(localStorage.getItem('alunos')) || []).map(
    a => new Aluno(a.nome, a.idade, a.curso, a.notaFinal)
  );

  let editIndex = null;

  renderTabela();

  form.onsubmit = function(event) {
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
    } else {
      alunos[editIndex] = novoAluno;
      editIndex = null;
    }

    salvarNoLocalStorage();
    form.reset();
    renderTabela();
  };

  function renderTabela() {
    tabela.innerHTML = '';

    alunos.forEach((aluno, index) => {
      const row = tabela.insertRow();

      row.insertCell(0).innerText = aluno.nome;
      row.insertCell(1).innerText = aluno.idade;
      row.insertCell(2).innerText = aluno.curso;
      row.insertCell(3).innerText = aluno.notaFinal;
      row.insertCell(4).innerText = aluno.isAprovado() ? "Aprovado" : "Reprovado";

      const acoes = row.insertCell(5);
      acoes.innerHTML = `
        <button onclick="editarAluno(${index})">Editar</button>
        <button onclick="excluirAluno(${index})">Excluir</button>
      `;
    });
  }

  window.editarAluno = function(index) {
    const aluno = alunos[index];
    document.getElementById('nome').value = aluno.nome;
    document.getElementById('idade').value = aluno.idade;
    document.getElementById('curso').value = aluno.curso;
    document.getElementById('nota').value = aluno.notaFinal;
    editIndex = index;
  };

  window.excluirAluno = function(index) {
    if (confirm('Tem certeza que deseja excluir este aluno?')) {
      alunos.splice(index, 1);
      salvarNoLocalStorage();
      renderTabela();
    }
  };

  function salvarNoLocalStorage() {
    // salva apenas os dados simples, sem os métodos da classe
    localStorage.setItem('alunos', JSON.stringify(alunos));
  }
});

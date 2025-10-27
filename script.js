document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById('form-aluno');
  const tabela = document.getElementById('tabela-alunos').querySelector('tbody');
  let alunos = JSON.parse(localStorage.getItem('alunos')) || [];
  let editIndex = null;

  renderTabela();

  form.onsubmit = function(event) {
    event.preventDefault();

    const nome = document.getElementById('nome').value.trim();
    const idade = document.getElementById('idade').value;
    const curso = document.getElementById('curso').value;
    const nota = document.getElementById('nota').value;

    if (!nome || !idade || !nota) {
      alert("Preencha todos os campos!");
      return;
    }

    if (editIndex === null) {
      alunos.push({ nome, idade, curso, nota });
    } else {
      alunos[editIndex] = { nome, idade, curso, nota };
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
      row.insertCell(3).innerText = aluno.nota;

      const acoes = row.insertCell(4);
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
    document.getElementById('nota').value = aluno.nota;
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
    localStorage.setItem('alunos', JSON.stringify(alunos));
  }
});

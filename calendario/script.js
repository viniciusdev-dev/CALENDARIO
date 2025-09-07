const diasSemana = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];

const observacoes = {
  12: "Folga",
  13: "Folga",
  14: "Folga",
  27: "Folga",
  28: "Folga",
  29: "Folga",
  19: "Trabalhar",
  20: "Trabalhar(e não bater ponto)",
  21: "Trabalhar"
};

const calendar = document.getElementById("calendar");

// cabeçalho
diasSemana.forEach(dia => {
  const cell = document.createElement("div");
  cell.classList.add("day", "header");
  cell.textContent = dia;
  calendar.appendChild(cell);
});

const primeiroDia = new Date(2025, 8, 1).getDay(); // setembro = mês 8
const ultimoDia = new Date(2025, 9, 0).getDate();

// espaços antes do 1º dia
for (let i = 0; i < primeiroDia; i++) {
  const cell = document.createElement("div");
  calendar.appendChild(cell);
}

// dias do mês
for (let dia = 1; dia <= ultimoDia; dia++) {
  const cell = document.createElement("div");
  cell.classList.add("day");

  // número do dia
  const num = document.createElement("div");
  num.textContent = dia;
  cell.appendChild(num);

  // observação
  if (observacoes[dia]) {
    const note = document.createElement("div");
    note.classList.add("note");

    if (observacoes[dia].includes("Folga")) {
      cell.classList.add("folga");
    } else {
      cell.classList.add("trabalho");
    }

    note.textContent = observacoes[dia];
    cell.appendChild(note);
  }

  calendar.appendChild(cell);
}


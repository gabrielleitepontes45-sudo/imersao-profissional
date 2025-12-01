const form = document.getElementById("form");
const lista = document.getElementById("lista");

// Envia dados ao backend ao cadastrar
form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const nome = document.getElementById("nome").value;
  const cargo = document.getElementById("cargo").value;

  await fetch("/colaboradores", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ nome, cargo })
  });

  carregarColaboradores();
  form.reset();
});

// Função para carregar colaboradores
async function carregarColaboradores() {
  const res = await fetch("/colaboradores");
  const colaboradores = await res.json();
  lista.innerHTML = "";

  colaboradores.forEach(c => {
    const li = document.createElement("li");
    li.textContent = `${c.nome} - ${c.cargo}`;
    lista.appendChild(li);
  });
}

// Carrega ao abrir a página
carregarColaboradores();
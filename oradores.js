const lista = document.querySelector("#lista");
const campoPesquisa = document.querySelector("#pesquisa");
const campoTema = document.querySelector("#tema");
const total = document.querySelector("#total");
const limpar = document.querySelector("#limpar");
const h2 = document.createElement("h2");

const temas = ["IA", "Web", "Cibersegurança"];
console.log(temas[0]); // IA
console.log(temas.length); // 3
temas.push("Robótica");
console.log(temas.length); // 4


const oradores = [
  { nome: "Ana Silva", tema: "IA", empresa: "TechLab" },
  { nome: "João Costa", tema: "Web", empresa: "DevHub" },
  { nome: "Gonçalo Dias", tema: "IA", empresa: "Continental" },
  { nome: "Afonso Ribeiro", tema: "IA", empresa: "Interfire" },
  { nome: "Eduardo Pereira", tema: "Web", empresa: "Weg" },
  { nome: "Francisco Silva", tema: "Cibersegurança", empresa: "Termoave" },

];

console.log(oradores[0].nome); // Ana Silva



function apresentarOradores(dados) {
  lista.replaceChildren();
  total.textContent = `${dados.length} resultado(s)`;

  if (dados.length === 0) {
    const aviso = document.createElement("p");
    aviso.textContent = "Nenhum orador encontrado.";
    lista.append(aviso);
    return;
  }

  dados.forEach(orador => {
    const cartao = document.createElement("article");
    cartao.classList.add("cartao");
    const nome = document.createElement("h2");
    nome.textContent = orador.nome;
    const tema = document.createElement("h5");
    tema.textContent = orador.tema;
    const empresa = document.createElement("p");
    empresa.textContent = orador.empresa;
    cartao.append(nome, tema, empresa);
    lista.append(cartao);
  });
}
function atualizar() {
  const pesquisa = campoPesquisa.value.trim().toLowerCase();
  const tema = campoTema.value;

  const resultados = oradores.filter(orador => {
    const nomeValido = orador.nome.toLowerCase()
      .includes(pesquisa);
    const temaValido = tema === "" || orador.tema === tema;
    return nomeValido && temaValido;
  });

  apresentarOradores(resultados);
}

campoPesquisa.addEventListener("input", atualizar);
campoTema.addEventListener("change", atualizar);

limpar.addEventListener("click", () => {
  campoPesquisa.value = "";
  campoTema.value = "";
  atualizar();
});

atualizar(); // Apresentar os dados ao abrir a página



// ======================================
// CIDADE EM DADOS - PERNAMBUCO
// População: Censo Demográfico 2022
// Fonte: IBGE
// ======================================

const populacaoPernambuco = 9058931;

const cidades = [
    { nome: "Recife", populacao: 1488920 },
    { nome: "Jaboatão dos Guararapes", populacao: 644037 },
    { nome: "Petrolina", populacao: 386791 },
    { nome: "Caruaru", populacao: 378048 },
    { nome: "Olinda", populacao: 349976 },
    { nome: "Paulista", populacao: 342167 },
    { nome: "Cabo de Santo Agostinho", populacao: 203440 },
    { nome: "Garanhuns", populacao: 142506 },
    { nome: "Vitória de Santo Antão", populacao: 134084 },
    { nome: "Igarassu", populacao: 115196 },
    { nome: "São Lourenço da Mata", populacao: 111249 },
    { nome: "Serra Talhada", populacao: 92228 },
    { nome: "Gravatá", populacao: 86516 },
    { nome: "Goiana", populacao: 81055 },
    { nome: "Araripina", populacao: 85088 }
];

// ======================================
// FUNÇÕES DE FORMATAÇÃO
// ======================================

function formatarNumero(numero) {
    return numero.toLocaleString("pt-BR");
}

function calcularParticipacao(populacao) {
    return (populacao / populacaoPernambuco) * 100;
}

function formatarPercentual(valor) {
    return valor.toLocaleString("pt-BR", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    }) + "%";
}

// ======================================
// SELETORES DE MUNICÍPIOS
// ======================================

const seletor1 = document.getElementById("cidade1");
const seletor2 = document.getElementById("cidade2");

function preencherSeletores() {

    cidades.forEach(cidade => {

        const opcao1 = document.createElement("option");
        opcao1.value = cidade.nome;
        opcao1.textContent = cidade.nome;

        const opcao2 = document.createElement("option");
        opcao2.value = cidade.nome;
        opcao2.textContent = cidade.nome;

        seletor1.appendChild(opcao1);
        seletor2.appendChild(opcao2);

    });

    seletor1.value = "Recife";
    seletor2.value = "Olinda";
}

// ======================================
// COMPARAÇÃO DE CIDADES
// ======================================

function compararCidades() {

    const cidade1 = cidades.find(
        cidade => cidade.nome === seletor1.value
    );

    const cidade2 = cidades.find(
        cidade => cidade.nome === seletor2.value
    );

    const resultado = document.getElementById(
        "resultadoComparacao"
    );

    if (!cidade1 || !cidade2) {
        resultado.innerHTML = "<p>Selecione os dois municípios.</p>";
        return;
    }

    if (cidade1.nome === cidade2.nome) {
        resultado.innerHTML = `
            <div class="diferenca">
                Escolha dois municípios diferentes para comparar.
            </div>
        `;
        return;
    }

    const participacao1 = calcularParticipacao(
        cidade1.populacao
    );

    const participacao2 = calcularParticipacao(
        cidade2.populacao
    );

    const diferenca = Math.abs(
        cidade1.populacao - cidade2.populacao
    );

    const maior = cidade1.populacao > cidade2.populacao
        ? cidade1
        : cidade2;

    const menor = cidade1.populacao > cidade2.populacao
        ? cidade2
        : cidade1;

    const percentualDiferenca =
        (diferenca / menor.populacao) * 100;

    resultado.innerHTML = `

        <div class="comparacao-card">

            <h3>${cidade1.nome}</h3>

            <p class="detalhe">População residente</p>

            <div class="dado-grande">
                ${formatarNumero(cidade1.populacao)}
            </div>

            <p class="detalhe">
                Participação na população de Pernambuco:
                <strong>${formatarPercentual(participacao1)}</strong>
            </p>

        </div>

        <div class="comparacao-card">

            <h3>${cidade2.nome}</h3>

            <p class="detalhe">População residente</p>

            <div class="dado-grande">
                ${formatarNumero(cidade2.populacao)}
            </div>

            <p class="detalhe">
                Participação na população de Pernambuco:
                <strong>${formatarPercentual(participacao2)}</strong>
            </p>

        </div>

        <div class="diferenca">

            <strong>ANÁLISE DA COMPARAÇÃO</strong>

            <p>
                ${maior.nome} possui
                ${formatarNumero(diferenca)}
                habitantes a mais que ${menor.nome}.
            </p>

            <p>
                Isso representa uma população
                ${formatarPercentual(percentualDiferenca)}
                maior em relação ao município menor.
            </p>

        </div>

    `;
}

// ======================================
// RANKING POPULACIONAL
// ======================================

function mostrarRanking(filtro = "") {

    const lista = document.getElementById("listaRanking");

    const cidadesOrdenadas = [...cidades]
        .sort((a, b) => b.populacao - a.populacao);

    const cidadesFiltradas = cidadesOrdenadas.filter(cidade =>
        cidade.nome.toLowerCase().includes(
            filtro.toLowerCase()
        )
    );

    lista.innerHTML = "";

    if (cidadesFiltradas.length === 0) {
        lista.innerHTML = `
            <p class="detalhe">
                Nenhum município encontrado.
            </p>
        `;
        return;
    }

    cidadesFiltradas.forEach(cidade => {

        const posicao = cidadesOrdenadas.indexOf(cidade) + 1;

        const largura =
            (cidade.populacao / cidadesOrdenadas[0].populacao) * 100;

        const item = document.createElement("div");

        item.className = "ranking-item";

        item.innerHTML = `

            <div class="ranking-numero">
                #${posicao}
            </div>

            <div>

                <div class="ranking-nome">
                    ${cidade.nome}
                </div>

                <div class="barra-fundo">
                    <div
                        class="barra"
                        style="width: ${largura}%"
                    ></div>
                </div>

            </div>

            <div class="ranking-populacao">
                ${formatarNumero(cidade.populacao)}
                <br>
                <small>
                    ${formatarPercentual(
                        calcularParticipacao(cidade.populacao)
                    )} de PE
                </small>
            </div>

        `;

        lista.appendChild(item);

    });
}

// ======================================
// PESQUISA DE MUNICÍPIOS
// ======================================

document
    .getElementById("pesquisaCidade")
    .addEventListener("input", function() {

        mostrarRanking(this.value);

    });

// ======================================
// BOTÃO COMPARAR
// ======================================

document
    .getElementById("compararBtn")
    .addEventListener("click", compararCidades);

// ======================================
// INICIALIZAÇÃO DO PROJETO
// ======================================

preencherSeletores();

compararCidades();

mostrarRanking();

document.getElementById("totalCidades").textContent =
    cidades.length;

console.log("Cidade em Dados iniciado com sucesso!");

// ======================================
// CONSULTA OFICIAL DE SANEAMENTO
// IBGE - Censo Demográfico 2022
// API Condepe/Fidem
// ======================================

const municipioConsulta = document.getElementById(
    "municipioConsulta"
);

const dadosSaneamento = document.getElementById(
    "dadosSaneamento"
);

const API_CONDEPE =
    "https://gold-psychological-admissions-guarantee.trycloudflare.com/api/observatorio/serie";

// Consulta um indicador de determinado município
async function consultarIndicador(fonte, indicador, codigo) {

    const parametros = new URLSearchParams({
        fonte: fonte,
        indicador: indicador,
        cd: codigo
    });

    const resposta = await fetch(
        `${API_CONDEPE}?${parametros}`
    );

    if (!resposta.ok) {
        throw new Error("Não foi possível consultar a API.");
    }

    const dados = await resposta.json();

    const registros = Array.isArray(dados)
        ? dados
        : dados.dados || dados.resultados ||
          dados.observacoes || dados.serie || [];

    const registro = registros.find(item =>
        String(item.cd_municipio_ibge || item.cd || item.codigo)
            === String(codigo)
    ) || registros[0];

    if (!registro || registro.valor == null) {
        return null;
    }

    return Number(
        String(registro.valor).replace(",", ".")
    );
}
async function consultarIndicadorEscolar(indicador, codigo) {

    const parametros = new URLSearchParams({
        fonte: "inep_censo_escolar",
        indicador: `Censo Escolar | ${indicador}`,
        ano: "2025"
    });

    const resposta = await fetch(
        `${API_CONDEPE}?${parametros}`
    );

    if (!resposta.ok) {
        throw new Error("Erro ao consultar dados da educação.");
    }

    const dados = await resposta.json();

    const registros = dados.observacoes || [];

    const registro = registros.find(item =>
        String(item.cd_municipio_ibge) === String(codigo)
    );

    if (!registro || registro.valor == null) {
        return null;
    }

    return Number(registro.valor);
}

// Formata números
function formatarDado(valor) {
    return valor.toLocaleString("pt-BR", {
        maximumFractionDigits: 2
    });
}

// Carrega os indicadores do município
async function carregarSaneamento() {

    const codigo = municipioConsulta.value;

    const nome = municipioConsulta.options[
        municipioConsulta.selectedIndex
    ].text;

    dadosSaneamento.innerHTML = `
        <p>Consultando dados oficiais de ${nome}...</p>
    `;

    try {

        const aguaRede = await consultarIndicador(
            "sidra_censo_2022_agua",
            "IBGE - Domicílios particulares permanentes ocupados - Rede geral de distribuição - Total",
            codigo
        );

        const aguaTotal = await consultarIndicador(
            "sidra_censo_2022_agua",
            "IBGE - Domicílios particulares permanentes ocupados - Total - Total",
            codigo
        );

        const esgotoRede = await consultarIndicador(
            "sidra_censo_2022_esgotamento",
            "IBGE - Domicílios particulares permanentes ocupados - Rede geral, rede pluvial ou fossa ligada à rede",
            codigo
        );

        const esgotoTotal = await consultarIndicador(
            "sidra_censo_2022_esgotamento",
            "IBGE - Domicílios particulares permanentes ocupados - Total",
            codigo
        );

        function percentual(parte, total) {
            if (parte === null || total === null || !total) {
                return null;
            }

            return (parte / total) * 100;
        }

        const percentualAgua = percentual(
            aguaRede, aguaTotal
        );

        const percentualEsgoto = percentual(
            esgotoRede, esgotoTotal
        );

        dadosSaneamento.innerHTML = `

            <article class="indicador-card">
                <span class="indicador-icone">💧</span>
                <h3>Abastecimento de água</h3>

                <div class="dado-grande">
                    ${percentualAgua === null
                        ? "Não disponível"
                        : formatarDado(percentualAgua) + "%"}
                </div>

                <p>
                    Domicílios com abastecimento pela rede geral
                    de distribuição.
                </p>

                <small>
                    ${aguaRede === null
                        ? "Dado não disponível"
                        : formatarDado(aguaRede) + " domicílios"}
                </small>
            </article>

            <article class="indicador-card">
                <span class="indicador-icone">🚰</span>
                <h3>Esgotamento sanitário</h3>

                <div class="dado-grande">
                    ${percentualEsgoto === null
                        ? "Não disponível"
                        : formatarDado(percentualEsgoto) + "%"}
                </div>

                <p>
                    Domicílios com rede geral, rede pluvial
                    ou fossa ligada à rede.
                </p>

                <small>
                    ${esgotoRede === null
                        ? "Dado não disponível"
                        : formatarDado(esgotoRede) + " domicílios"}
                </small>
            </article>

            <div class="observacao">
                Município: ${nome}<br>
                Referência: Censo Demográfico 2022 — IBGE.<br>
                Organização dos dados: Condepe/Fidem.
            </div>
        `;

    } catch (erro) {

        console.error("Erro ao consultar saneamento:", erro);

         dadosSaneamento.innerHTML = `
            <p>
                Erro ao carregar os dados: ${erro.message}
            </p>
        `;
    }
}

// ======================================
// CONSULTA OFICIAL DE EDUCAÇÃO
// INEP - Censo Escolar 2025
// ======================================

async function carregarEducacao() {

    const codigo = municipioConsulta.value;

    const nome = municipioConsulta.options[
        municipioConsulta.selectedIndex
    ].text;

    const dadosEducacao = document.getElementById(
        "dadosEducacao"
    );

    dadosEducacao.innerHTML = `
        <p>Consultando dados de ${nome}...</p>
    `;

    try {

        const [matriculas, docentes] = await Promise.all([

            consultarIndicadorEscolar("qt_mat_bas", codigo),

            consultarIndicadorEscolar("qt_doc_bas", codigo)

        ]);

        dadosEducacao.innerHTML = `

            <p>
                <strong>Matrículas:</strong>
                ${matriculas === null
                    ? "Não disponível"
                    : formatarDado(matriculas)}
            </p>

            <p>
                <strong>Docentes:</strong>
                ${docentes === null
                    ? "Não disponível"
                    : formatarDado(docentes)}
            </p>

            <small>
                Município: ${nome}<br>
                Referência: Censo Escolar 2025 — INEP.
            </small>

        `;

    } catch (erro) {

        console.error("Erro ao consultar educação:", erro);

        dadosEducacao.innerHTML = `
            <p>Erro ao carregar os dados da educação.</p>
        `;
    }
}

// ======================================
// ATUALIZAÇÃO DOS DADOS
// ======================================

municipioConsulta.addEventListener(
    "change",
    carregarSaneamento
);

municipioConsulta.addEventListener(
    "change",
    carregarEducacao
);

// Primeiras consultas
carregarSaneamento();
carregarEducacao();
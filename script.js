const campos = [
  "nomeAluno", "curso", "periodoSemestre", "prontuario", "emailAluno", "telefoneAluno", "deficiencia", "deficienciaDescricao",
  "tipoEstagio", "areaEstagio", "areaEstagioOutro", "inicioEstagio", "terminoEstagio", "horarioEstagio", "totalHoras", "avaliacaoRelatorio", "motivoEncerramento", "motivoOutro",
  "razaoSocial", "cnpj", "ramoAtividade", "cpfAutonomo", "telefoneEmpresa", "endereco", "cep", "bairro", "cidade", "estado",
  "representanteLegal", "cargoRepresentante", "emailEmpresa",
  "supervisor", "funcaoSupervisor", "emailSupervisor",
  "orientadorNome", "orientadorEmail",
  "cargaHorariaPlano", "relatoSintetico", "realizada", "motivoNaoRealizacao", "motivoNaoRealizacaoOutro",
  "atividadeNaoPrevistaDescricao", "atividadeNaoPrevistaJustificativa",
  "observacaoHoras", "observacaoMinimo", "observacaoMaximo",
  "participacaoHoras", "participacaoMinimo", "participacaoMaximo",
  "regenciaHoras", "regenciaMinimo", "regenciaMaximo", "totalAtividades",
  "tipoRelatorio", "atividadesCronologicas", "descricaoAtividades", "principalAtividade"
];

const obrigatorios = [
  "nomeAluno", "curso", "periodoSemestre", "prontuario", "emailAluno", "telefoneAluno", "deficiencia",
  "tipoEstagio", "areaEstagio", "inicioEstagio", "terminoEstagio", "horarioEstagio", "totalHoras", "avaliacaoRelatorio",
  "razaoSocial", "telefoneEmpresa", "endereco", "cep", "bairro", "cidade", "estado",
  "representanteLegal", "cargoRepresentante", "emailEmpresa",
  "supervisor", "funcaoSupervisor", "emailSupervisor",
  "orientadorNome", "orientadorEmail",
  "cargaHorariaPlano", "relatoSintetico", "realizada",
  "observacaoHoras", "participacaoHoras", "regenciaHoras", "totalAtividades",
  "tipoRelatorio", "atividadesCronologicas", "descricaoAtividades", "principalAtividade"
];

const regex = {
  cpf: /^\d{3}\.\d{3}\.\d{3}-\d{2}$/,
  cnpj: /^\d{2}\.\d{3}\.\d{3}\/\d{4}-\d{2}$/,
  cep: /^\d{5}-\d{3}$/,
  data: /^(0[1-9]|[12]\d|3[01])\/(0[1-9]|1[0-2])\/\d{4}$/
};

const relatosPorArea = {
  "Educação Infantil": `Foram desenvolvidas atividades de observação da rotina pedagógica, acompanhamento das interações entre crianças e educadores, participação em propostas de cuidado e educação, organização de materiais, apoio às atividades planejadas e reflexão sobre os campos de experiência da Educação Infantil.`,
  "Anos Iniciais do Ensino Fundamental": `Foram desenvolvidas atividades de observação da rotina escolar, acompanhamento das práticas de alfabetização, letramento, matemática e demais componentes curriculares, participação em atividades propostas pelo(a) professor(a), apoio aos estudantes e desenvolvimento de intervenções pedagógicas.`,
  "Gestão": `Foram desenvolvidas atividades de observação e acompanhamento da organização administrativa e pedagógica da escola, participação em processos de planejamento, análise de documentos institucionais, acompanhamento de reuniões e colaboração em ações relacionadas à gestão escolar.`,
  "EJA": `Foram desenvolvidas atividades de observação e participação em práticas pedagógicas voltadas à Educação de Jovens e Adultos, considerando as trajetórias dos estudantes, suas experiências sociais e os processos de escolarização.`,
  "Espaços não Escolares": `Foram desenvolvidas atividades de observação e participação em práticas educativas realizadas em espaço não escolar, considerando os objetivos institucionais, o público atendido e as ações socioeducativas desenvolvidas.`,
  "NAPNE": `Foram desenvolvidas atividades de observação e participação em ações voltadas à inclusão, acessibilidade e acompanhamento de estudantes público-alvo da educação especial, considerando recursos, adaptações e estratégias de permanência.`,
  "Biblioteca": `Foram desenvolvidas atividades de observação e participação na organização da biblioteca, atendimento aos usuários, mediação de leitura, apoio a projetos culturais e ações de incentivo à leitura.`,
  "Mulheres Mil": `Foram desenvolvidas atividades de observação e participação em ações formativas relacionadas ao Programa Mulheres Mil, considerando inclusão social, cidadania, formação integral e apoio às participantes.`,
  "LAPED": `Foram desenvolvidas atividades de observação, organização de materiais pedagógicos, apoio a projetos formativos e participação em ações vinculadas ao laboratório.`,
  "Laboratório de Tecnologia Assistiva": `Foram desenvolvidas atividades de observação e participação na organização de recursos de tecnologia assistiva, estudo de materiais acessíveis, apoio à adaptação de recursos e acompanhamento de práticas voltadas à acessibilidade.`
};

function abrirAba(event, id) {
  document.querySelectorAll(".conteudo-aba").forEach(aba => aba.classList.remove("ativo"));
  document.querySelectorAll(".aba").forEach(botao => botao.classList.remove("ativa"));
  document.getElementById(id).classList.add("ativo");
  event.currentTarget.classList.add("ativa");
}

function onlyDigits(value) {
  return value.replace(/\D/g, "");
}

function maskCpf(value) {
  value = onlyDigits(value).slice(0, 11);
  value = value.replace(/(\d{3})(\d)/, "$1.$2");
  value = value.replace(/(\d{3})(\d)/, "$1.$2");
  value = value.replace(/(\d{3})(\d{1,2})$/, "$1-$2");
  return value;
}

function maskCnpj(value) {
  value = onlyDigits(value).slice(0, 14);
  value = value.replace(/^(\d{2})(\d)/, "$1.$2");
  value = value.replace(/^(\d{2})\.(\d{3})(\d)/, "$1.$2.$3");
  value = value.replace(/\.(\d{3})(\d)/, ".$1/$2");
  value = value.replace(/(\d{4})(\d)/, "$1-$2");
  return value;
}

function maskCep(value) {
  value = onlyDigits(value).slice(0, 8);
  return value.replace(/^(\d{5})(\d)/, "$1-$2");
}

function maskData(value) {
  value = onlyDigits(value).slice(0, 8);
  value = value.replace(/^(\d{2})(\d)/, "$1/$2");
  value = value.replace(/^(\d{2})\/(\d{2})(\d)/, "$1/$2/$3");
  return value;
}

function maskTelefone(value) {
  value = onlyDigits(value).slice(0, 11);
  if (value.length <= 10) {
    value = value.replace(/^(\d{2})(\d)/, "($1) $2");
    value = value.replace(/(\d{4})(\d)/, "$1-$2");
  } else {
    value = value.replace(/^(\d{2})(\d)/, "($1) $2");
    value = value.replace(/(\d{5})(\d)/, "$1-$2");
  }
  return value;
}

document.querySelectorAll("[data-mask]").forEach(input => {
  input.addEventListener("input", () => {
    const mask = input.dataset.mask;
    if (mask === "cpf") input.value = maskCpf(input.value);
    if (mask === "cnpj") input.value = maskCnpj(input.value);
    if (mask === "cep") input.value = maskCep(input.value);
    if (mask === "data") input.value = maskData(input.value);
    if (mask === "telefone") input.value = maskTelefone(input.value);
  });
});

document.addEventListener("DOMContentLoaded", () => {
  const area = document.getElementById("areaEstagio");
  if (area) {
    area.addEventListener("change", preencherRelatoPorArea);
  }
});

function preencherRelatoPorArea() {
  const area = valor("areaEstagio");
  const campo = document.getElementById("relatoSintetico");
  if (!campo) return;
  campo.value = relatosPorArea[area] || "";
}

function valor(id) {
  const el = document.getElementById(id);
  return el ? el.value.trim() : "";
}

function validarEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function validarDatasReais(data) {
  if (!regex.data.test(data)) return false;
  const [dia, mes, ano] = data.split("/").map(Number);
  const d = new Date(ano, mes - 1, dia);
  return d.getFullYear() === ano && d.getMonth() === mes - 1 && d.getDate() === dia;
}

function campoNome(id) {
  const el = document.getElementById(id);
  const label = el ? el.previousElementSibling : null;
  return label && label.tagName === "LABEL" ? label.textContent.replace("*", "").trim() : id;
}

function validar() {
  const erros = [];
  document.querySelectorAll("input, select, textarea").forEach(el => el.classList.remove("erro"));

  obrigatorios.forEach(id => {
    const el = document.getElementById(id);
    if (el && !valor(id)) {
      erros.push(`Preencha o campo obrigatório: ${campoNome(id)}.`);
      el.classList.add("erro");
    }
  });

  ["inicioEstagio", "terminoEstagio"].forEach(id => {
    const el = document.getElementById(id);
    if (valor(id) && !validarDatasReais(valor(id))) {
      erros.push(`${campoNome(id)} deve estar no formato dd/mm/aaaa.`);
      el.classList.add("erro");
    }
  });

  ["emailAluno", "emailEmpresa", "emailSupervisor", "orientadorEmail"].forEach(id => {
    const el = document.getElementById(id);
    if (el && valor(id) && !validarEmail(valor(id))) {
      erros.push(`${campoNome(id)} deve conter um e-mail válido.`);
      el.classList.add("erro");
    }
  });

  if (valor("deficiencia") === "Sim" && !valor("deficienciaDescricao")) {
    erros.push("Especifique a deficiência.");
    document.getElementById("deficienciaDescricao").classList.add("erro");
  }

  if (valor("areaEstagio") === "Outros" && !valor("areaEstagioOutro")) {
    erros.push("Descreva o outro tipo de estágio.");
    document.getElementById("areaEstagioOutro").classList.add("erro");
  }

  if (valor("motivoEncerramento") === "Outro" && !valor("motivoOutro")) {
    erros.push("Descreva o outro motivo de encerramento.");
    document.getElementById("motivoOutro").classList.add("erro");
  }

  if (valor("realizada") === "Não" && !valor("motivoNaoRealizacao")) {
    erros.push("Informe o motivo da não realização da atividade.");
    document.getElementById("motivoNaoRealizacao").classList.add("erro");
  }

  if (valor("motivoNaoRealizacao") === "Outro" && !valor("motivoNaoRealizacaoOutro")) {
    erros.push("Descreva o outro motivo da não realização.");
    document.getElementById("motivoNaoRealizacaoOutro").classList.add("erro");
  }

  if (valor("cnpj") && !regex.cnpj.test(valor("cnpj"))) erros.push("CNPJ deve estar no formato 00.000.000/0000-00.");
  if (valor("cpfAutonomo") && !regex.cpf.test(valor("cpfAutonomo"))) erros.push("CPF deve estar no formato 000.000.000-00.");
  if (valor("cep") && !regex.cep.test(valor("cep"))) erros.push("CEP deve estar no formato 00000-000.");

  return erros;
}

function setMensagem(texto, tipo) {
  const box = document.getElementById("mensagens");
  if (!box) return;
  box.className = `mensagens ${tipo || ""}`;
  box.innerHTML = texto;
}

function preencherSaida(id, texto = null) {
  document.querySelectorAll(`[data-out="${id}"]`).forEach(el => {
    el.textContent = texto === null ? (valor(id) || "[preencher]") : texto;
  });
}

function gerarDocumento() {
  const erros = validar();

  if (erros.length) {
    setMensagem("<strong>Revise antes de gerar:</strong><br>" + erros.slice(0, 15).join("<br>"), "erro");
    return false;
  }

  campos.forEach(id => preencherSaida(id));

  preencherSaida("deficienciaTexto", valor("deficiencia") === "Sim"
    ? `Sim — ${valor("deficienciaDescricao")}`
    : "Não"
  );

  preencherSaida("motivoEncerramentoFinal", valor("motivoEncerramento") === "Outro"
    ? valor("motivoOutro")
    : (valor("motivoEncerramento") || "Não se aplica")
  );

  preencherSaida("motivoNaoRealizacaoFinal", valor("motivoNaoRealizacao") === "Outro"
    ? valor("motivoNaoRealizacaoOutro")
    : (valor("motivoNaoRealizacao") || "Não se aplica")
  );

  preencherSaida("areaEstagioFinal", valor("areaEstagio") === "Outros"
    ? valor("areaEstagioOutro")
    : valor("areaEstagio")
  );

  setMensagem("Documento gerado com sucesso. Agora você pode imprimir ou salvar em PDF.", "ok");
  return true;
}

function imprimirDocumento() {
  if (gerarDocumento()) {
    window.print();
  }
}

function limparFormulario() {
  document.querySelectorAll("input, select, textarea").forEach(el => {
    if (el.id === "estado") {
      el.value = "SP";
    } else if (el.id === "curso") {
      el.value = "Licenciatura em Pedagogia";
    } else if (el.id === "ramoAtividade") {
      el.value = "Educação";
    } else if (el.id === "funcaoSupervisor") {
      el.value = "Professor(a)";
    } else {
      el.value = "";
    }
    el.classList.remove("erro");
  });

  setMensagem("", "");
}

const page = document.body.dataset.page;

const brl = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
  maximumFractionDigits: 0,
});

const exams = [
  { icon: "US", image: "obstetrica", title: "Ecografia obstétrica", detail: "Acompanhamento gestacional com orientação de preparo e histórico no portal." },
  { icon: "DP", image: "doppler", title: "Ecografia com dopplerfluxometria", detail: "Carótidas, vertebrais, membros inferiores e superiores conforme solicitação médica." },
  { icon: "EG", image: "geral", title: "Ecografia geral", detail: "Abdômen, tireoide, vias urinárias, partes moles e rotinas diagnósticas." },
  { icon: "EM", image: "mamaria", title: "Ecografia mamária", detail: "Complemento diagnóstico integrado à jornada de prevenção feminina." },
  { icon: "RX", image: "raiox", title: "Raio-X convencional", detail: "Atendimento rápido, laudo rastreável e entrega digital para médico solicitante." },
  { icon: "RE", image: "reed", title: "REED", detail: "Radiografia do esôfago, estômago e duodeno com preparo controlado." },
  { icon: "RC", image: "contrastado", title: "Raio-X contrastados", detail: "Cólon/enema, trânsito intestinal, uretrocistografia e fistulografia." },
  { icon: "HS", image: "histero", title: "Histerossalpingografia", detail: "Exame especializado com checklist de preparo, documentos e confirmação." },
  { icon: "MD", image: "mamografia", title: "Mamografia Digital", detail: "Fluxo preventivo com campanhas, histórico anual e entrega segura de laudo." },
  { icon: "DO", image: "densi", title: "Densitometria Óssea", detail: "Monitoramento preventivo e recorrência anual automatizada no CRM." },
];

const staffMetrics = [
  ["Receita do dia", "R$ 18.240", "+14% vs. média"],
  ["Agendamentos", "124", "76% confirmados"],
  ["Leads abertos", "38", "12 vindos do Instagram"],
  ["Laudos no prazo", "91%", "Meta interna: 95%"],
];

const agenda = [
  ["08:10", "Mariana Fontoura", "Ecografia mamária", "Caxias do Sul", "Confirmado"],
  ["08:40", "Roberto Lima", "Raio-X convencional", "Vacaria", "Pré-cadastro"],
  ["09:20", "Juliana Torres", "Mamografia Digital", "Caxias do Sul", "Autorização"],
  ["10:00", "Pedro Henrique", "REED", "Vacaria", "Preparo enviado"],
  ["10:40", "Ana Paula", "Ecografia geral", "Caxias do Sul", "Encaixe"],
  ["11:20", "Beatriz Souza", "Densitometria Óssea", "Caxias do Sul", "Confirmado"],
  ["14:00", "Clínica São Lucas", "Pacote de encaminhamentos", "Vacaria", "Parceria"],
];

const leads = [
  { name: "Ana Paula", exam: "Ecografia geral", channel: "Instagram", stage: "Novo lead", value: 280, urgency: "Hoje" },
  { name: "Marcos Vinicius", exam: "Raio-X contrastado", channel: "Google", stage: "Novo lead", value: 520, urgency: "24h" },
  { name: "Juliana Torres", exam: "Mamografia Digital", channel: "WhatsApp", stage: "Qualificado", value: 350, urgency: "Preventivo" },
  { name: "Clínica São Lucas", exam: "Encaminhamentos mensais", channel: "Indicação médica", stage: "Qualificado", value: 6200, urgency: "Parceria" },
  { name: "Roberto Lima", exam: "Raio-X convencional", channel: "Recepção", stage: "Agendado", value: 160, urgency: "Manhã" },
  { name: "Camila Nunes", exam: "Densitometria Óssea", channel: "Instagram", stage: "Agendado", value: 260, urgency: "Rotina" },
  { name: "Pedro Henrique", exam: "REED", channel: "WhatsApp", stage: "Realizado", value: 430, urgency: "Laudo" },
  { name: "Beatriz Souza", exam: "Ecografia obstétrica", channel: "WhatsApp", stage: "Realizado", value: 310, urgency: "Retorno" },
];

const patients = [
  ["Mariana Fontoura", "Ecografia mamária", "Laudo liberado", "Particular"],
  ["Pedro Henrique", "REED", "Aguardando assinatura", "Unimed"],
  ["Juliana Torres", "Mamografia Digital", "Campanha preventiva", "Particular"],
  ["Roberto Lima", "Raio-X convencional", "Realizado", "IPE Saúde"],
  ["Camila Nunes", "Densitometria Óssea", "Recorrência anual", "Bradesco Saúde"],
  ["Ana Paula", "Lead Instagram", "Converter em agenda", "A definir"],
];

const employees = [
  ["Recepção Caxias", "4 colaboradores", "Atendimento e autorização", "Online"],
  ["Técnicos de imagem", "6 colaboradores", "Salas RX, mamografia e ecografia", "Operando"],
  ["Médicos laudadores", "3 profissionais", "Assinatura e revisão de laudos", "SLA 91%"],
  ["Financeiro/caixa", "2 colaboradores", "PDV, convênios e fechamento", "Caixa aberto"],
  ["Marketing", "1 colaborador", "Instagram, Google e campanhas", "12 leads hoje"],
  ["Gestão clínica", "2 gestores", "Agenda, estoque e qualidade", "Monitorando"],
];

const stock = [
  ["Contraste radiológico", "Insumo", 18, 12, "Seguro"],
  ["Filmes e envelopes", "Entrega", 42, 35, "Seguro"],
  ["Gel para ultrassom", "Ecografia", 9, 16, "Repor"],
  ["Luvas P/M/G", "EPI", 210, 120, "Seguro"],
  ["Lençol descartável", "Sala", 33, 40, "Atenção"],
  ["Pulseiras de identificação", "Recepção", 76, 50, "Seguro"],
];

const products = [
  { name: "Ecografia geral", price: 280 },
  { name: "Mamografia Digital", price: 350 },
  { name: "Densitometria Óssea", price: 260 },
  { name: "Raio-X convencional", price: 160 },
  { name: "REED", price: 430 },
  { name: "Histerossalpingografia", price: 680 },
];

let receipt = [
  { name: "Ecografia geral", price: 280 },
  { name: "Mamografia Digital", price: 350 },
];

const clientExams = [
  ["Ecografia mamária", "22/06/2026 · 09:00", "Confirmado"],
  ["Mamografia Digital", "Laudo liberado", "Disponível"],
  ["Densitometria Óssea", "Retorno anual", "Programado"],
];

const clientPayments = [
  ["Ecografia mamária", "R$ 280", "Pago"],
  ["Mamografia Digital", "R$ 350", "Pago"],
  ["Densitometria Óssea", "R$ 260", "Pendente"],
];

const clientSections = {
  consultas: [
    ["Consulta de orientação", "22/06/2026 · 15:30", "Retorno de laudo com atendimento remoto e link liberado."],
    ["Recepção digital", "Hoje · online", "Chat aberto para documentos, preparo e autorização."],
    ["Médico solicitante", "Compartilhamento seguro", "Enviar laudos e imagens para profissional indicado."],
  ],
  agenda: [
    ["Ecografia mamária", "22/06/2026 · 09:00", "Unidade Caxias do Sul · chegar 15 minutos antes."],
    ["Retorno de laudo", "22/06/2026 · 15:30", "Teleatendimento com confirmação automática."],
    ["Densitometria Óssea", "05/07/2026 · 10:10", "Agendamento preventivo em análise."],
  ],
  exames: [
    ["Mamografia Digital", "Laudo liberado", "Download, prévia e compartilhamento com médico."],
    ["Ecografia mamária", "Confirmado", "Preparo enviado e exames anteriores anexados."],
    ["Imagem diagnóstica", "14 arquivos", "Imagens DICOM simuladas e 3 prévias em JPG."],
  ],
  pagamentos: [
    ["Recibo 1048", "R$ 350 · pago", "Mamografia Digital quitada em cartão."],
    ["Recibo 1049", "R$ 280 · pago", "Ecografia mamária quitada via Pix."],
    ["Orçamento 1052", "R$ 260 · pendente", "Densitometria Óssea aguardando confirmação."],
  ],
  historico: [
    ["2026", "2 exames realizados", "Mamografia Digital e Ecografia mamária."],
    ["2025", "1 exame realizado", "Densitometria Óssea preventiva."],
    ["Documentos", "5 anexos", "Pedido médico, exames anteriores e comprovantes."],
  ],
  prontuario: [
    ["Dados do paciente", "Mariana Fontoura", "CPF final 4481 · nascimento 14/08/1988 · particular."],
    ["Observações clínicas", "Sem alergias registradas", "Histórico familiar informado no cadastro."],
    ["Contato e LGPD", "(54) 99941-3048", "Consentimento para WhatsApp e portal ativo."],
  ],
};

const hologramProfiles = {
  woman: {
    name: "Mariana",
    image: "./assets/hologram-woman.png",
    alt: "Holograma de paciente mulher",
    label: "Paciente mulher",
    detail: "Perfil adulto · ID CED-4481",
    heatClass: "heat-breast",
    heatTitle: "Mapa de calor",
    heatDetail: "Mama esquerda · último exame: Ecografia mamária",
    summary: "Seu próximo exame está confirmado. Revise o preparo, acompanhe pagamentos e baixe laudos pelo painel.",
  },
  man: {
    name: "Carlos",
    image: "./assets/hologram-man.png",
    alt: "Holograma de paciente homem",
    label: "Paciente homem",
    detail: "Perfil adulto · ID CED-3091",
    heatClass: "heat-knee",
    heatTitle: "Mapa de calor",
    heatDetail: "Joelho direito · último exame: Raio-X convencional",
    summary: "Seu raio-X está em acompanhamento. Veja a agenda, pagamentos e histórico diagnóstico no painel.",
  },
  girl: {
    name: "Lia",
    image: "./assets/hologram-girl.png",
    alt: "Holograma de paciente menina",
    label: "Paciente menina",
    detail: "Perfil infantil · ID CED-1120",
    heatClass: "heat-abdomen",
    heatTitle: "Mapa de calor",
    heatDetail: "Abdômen superior · último exame: Ecografia geral",
    summary: "A agenda infantil está confirmada. Responsável pode acompanhar preparo, anexos e laudos com segurança.",
  },
  boy: {
    name: "Noah",
    image: "./assets/hologram-child.png",
    alt: "Holograma de paciente menino",
    label: "Paciente menino",
    detail: "Perfil infantil · ID CED-1188",
    heatClass: "heat-head",
    heatTitle: "Mapa de calor",
    heatDetail: "Seios da face · último exame: Raio-X",
    summary: "O acompanhamento pediátrico está organizado com exames, pagamentos e histórico em um só lugar.",
  },
};

function tag(text) {
  const key = text.toLowerCase();
  const tone = key.includes("repor") || key.includes("autorização") ? "red" : key.includes("atenção") || key.includes("preparo") ? "amber" : key.includes("lead") || key.includes("instagram") ? "blue" : key.includes("confirmado") || key.includes("seguro") || key.includes("online") ? "green" : "";
  return `<span class="tag ${tone}">${text}</span>`;
}

function renderSite() {
  const grid = document.querySelector("[data-exam-grid]");
  if (grid) {
    grid.innerHTML = exams
      .map(
        (exam) => `
          <article class="exam-card">
            <div class="exam-media exam-${exam.image}">
              <span class="scan-line"></span>
              <span class="exam-icon">${exam.icon}</span>
            </div>
            <h3>${exam.title}</h3>
            <p>${exam.detail}</p>
          </article>
        `,
      )
      .join("");
  }

}

function renderClientPage() {
  const login = document.querySelector("[data-client-login-screen]");
  const dashboard = document.querySelector("[data-client-dashboard]");
  const session = localStorage.getItem("cedimagem.client");

  if (session === "active") {
    login.classList.add("is-hidden");
    dashboard.classList.remove("is-hidden");
  }

  document.querySelector("[data-client-page-form]").addEventListener("submit", (event) => {
    event.preventDefault();
    const email = document.querySelector("[data-client-page-email]").value.trim().toLowerCase();
    const pass = document.querySelector("[data-client-page-pass]").value.trim();
    if (email === "cliente@cedimagem.com.br" && pass === "ced2026") {
      localStorage.setItem("cedimagem.client", "active");
      login.classList.add("is-hidden");
      dashboard.classList.remove("is-hidden");
    }
  });

  document.querySelector("[data-client-page-logout]").addEventListener("click", () => {
    localStorage.removeItem("cedimagem.client");
    window.location.reload();
  });

  renderClientData();
  wireHologramProfiles();
  wirePatientViews();
}

function renderClientData() {
  document.querySelector("[data-client-exams]").innerHTML = clientExams
    .map(([name, date, status]) => `<div class="diagnostic-row"><span class="mini-icon">DX</span><div><strong>${name}</strong><small>${date}</small></div><b>${status}</b></div>`)
    .join("");

  document.querySelector("[data-client-payments]").innerHTML = clientPayments
    .map(([name, price, status]) => `<div class="diagnostic-row"><span class="mini-icon blue">PG</span><div><strong>${name}</strong><small>${price}</small></div><b>${status}</b></div>`)
    .join("");

  Object.entries(clientSections).forEach(([key, rows]) => {
    const target = document.querySelector(`[data-client-${key}]`);
    if (!target) return;
    target.innerHTML = rows
      .map(([title, subtitle, detail]) => `<article class="client-section-card"><span class="mini-icon red">${title.slice(0, 2).toUpperCase()}</span><h3>${title}</h3><small>${subtitle}</small><p>${detail}</p></article>`)
      .join("");
  });
}

function wirePatientViews() {
  document.querySelectorAll("[data-patient-view]").forEach((button) => {
    button.addEventListener("click", () => {
      const view = button.dataset.patientView;
      document.querySelectorAll("[data-patient-view]").forEach((item) => item.classList.toggle("active", item === button));
      document.querySelectorAll(".patient-view").forEach((section) => section.classList.toggle("active", section.id === view));
      window.scrollTo(0, 0);
    });
  });
}

function wireHologramProfiles() {
  const image = document.querySelector("[data-hologram-image]");
  const name = document.querySelector("[data-hologram-patient-name]");
  const summary = document.querySelector("[data-hologram-patient-summary]");
  const label = document.querySelector("[data-hologram-label]");
  const detail = document.querySelector("[data-hologram-detail]");
  const heatSpot = document.querySelector("[data-heatmap-spot]");
  const heatTitle = document.querySelector("[data-heatmap-title]");
  const heatDetail = document.querySelector("[data-heatmap-detail]");
  const chipName = document.querySelector(".patient-chip strong");

  document.querySelectorAll("[data-hologram-profile]").forEach((button) => {
    button.addEventListener("click", () => {
      const profile = hologramProfiles[button.dataset.hologramProfile] || hologramProfiles.woman;
      image.src = profile.image;
      image.alt = profile.alt;
      image.dataset.kind = button.dataset.hologramProfile;
      name.textContent = profile.name;
      summary.textContent = profile.summary;
      label.textContent = profile.label;
      detail.textContent = profile.detail;
      heatSpot.className = `heatmap-hotspot ${profile.heatClass}`;
      heatTitle.textContent = profile.heatTitle;
      heatDetail.textContent = profile.heatDetail;
      chipName.textContent = `${profile.name} Fontoura`;
      document.querySelectorAll("[data-hologram-profile]").forEach((item) => item.classList.toggle("active", item === button));
    });
  });
}

function renderStaff() {
  const session = localStorage.getItem("cedimagem.staff");
  const login = document.querySelector("[data-staff-login]");
  const app = document.querySelector("[data-staff-app]");

  if (session === "active") {
    login.classList.add("is-hidden");
    app.classList.remove("is-hidden");
  }

  document.querySelector("[data-staff-form]").addEventListener("submit", (event) => {
    event.preventDefault();
    const email = document.querySelector("[data-staff-email]").value.trim().toLowerCase();
    const pass = document.querySelector("[data-staff-pass]").value.trim();
    if (email === "equipe@cedimagem.com.br" && pass === "ced2026") {
      localStorage.setItem("cedimagem.staff", "active");
      login.classList.add("is-hidden");
      app.classList.remove("is-hidden");
    }
  });

  document.querySelector("[data-staff-logout]").addEventListener("click", () => {
    localStorage.removeItem("cedimagem.staff");
    window.location.reload();
  });

  renderStaffData();
  wireStaffViews();
}

function renderStaffData() {
  document.querySelector("[data-staff-metrics]").innerHTML = staffMetrics
    .map(([label, value, note]) => `<article class="metric-card"><span>${label}</span><strong>${value}</strong><small>${note}</small></article>`)
    .join("");

  const agendaList = agenda
    .slice(0, 4)
    .map(([time, patient, exam, unit, status]) => `<div class="list-item"><div class="row-between"><strong>${time} · ${patient}</strong>${tag(status)}</div><p>${exam} · ${unit}</p></div>`)
    .join("");
  document.querySelector("[data-agenda-list]").innerHTML = `<div class="list-stack">${agendaList}</div>`;

  const hotLeads = leads
    .filter((lead) => lead.stage !== "Realizado")
    .slice(0, 4)
    .map((lead) => `<div class="list-item"><div class="row-between"><strong>${lead.name}</strong>${tag(lead.channel)}</div><p>${lead.exam} · ${brl.format(lead.value)} · ${lead.urgency}</p></div>`)
    .join("");
  document.querySelector("[data-hot-leads]").innerHTML = `<div class="list-stack">${hotLeads}</div>`;

  renderKanban();
  renderAgendaTable();
  renderCards("[data-patient-cards]", patients);
  renderCards("[data-staff-cards]", employees);
  renderStock();
  renderPdv();
}

function renderKanban() {
  const stages = ["Novo lead", "Qualificado", "Agendado", "Realizado"];
  document.querySelector("[data-crm-kanban]").innerHTML = stages
    .map((stage) => {
      const cards = leads.filter((lead) => lead.stage === stage);
      return `<article class="kanban-col"><h3>${stage} (${cards.length})</h3>${cards
        .map(
          (lead) => `<div class="lead-card"><div class="row-between"><strong>${lead.name}</strong>${tag(lead.channel)}</div><p>${lead.exam}</p><div class="row-between"><span>${brl.format(lead.value)}</span>${tag(lead.urgency)}</div></div>`,
        )
        .join("")}</article>`;
    })
    .join("");
}

function renderAgendaTable() {
  document.querySelector("[data-agenda-table]").innerHTML = agenda
    .map(([time, patient, exam, unit, status]) => `<tr><td><strong>${time}</strong></td><td>${patient}</td><td>${exam}</td><td>${unit}</td><td>${tag(status)}</td></tr>`)
    .join("");
}

function renderCards(selector, rows) {
  document.querySelector(selector).innerHTML = rows
    .map(([title, subtitle, detail, status]) => `<article class="data-card"><div class="row-between"><span class="card-icon">${title.slice(0, 2).toUpperCase()}</span>${tag(status)}</div><h3>${title}</h3><p>${subtitle}</p><p>${detail}</p></article>`)
    .join("");
}

function renderStock() {
  document.querySelector("[data-stock-table]").innerHTML = stock
    .map(([item, category, quantity, min, status]) => `<tr><td><strong>${item}</strong></td><td>${category}</td><td>${quantity}</td><td>${min}</td><td>${tag(status)}</td></tr>`)
    .join("");
}

function renderPdv() {
  document.querySelector("[data-pdv-list]").innerHTML = products
    .map((item, index) => `<div class="pdv-item"><div><strong>${item.name}</strong><p>${brl.format(item.price)}</p></div><button type="button" data-add-product="${index}">Adicionar</button></div>`)
    .join("");

  document.querySelectorAll("[data-add-product]").forEach((button) => {
    button.addEventListener("click", () => {
      receipt.push(products[Number(button.dataset.addProduct)]);
      renderReceipt();
    });
  });
  renderReceipt();
}

function renderReceipt() {
  const total = receipt.reduce((sum, item) => sum + item.price, 0);
  document.querySelector("[data-receipt]").innerHTML = `
    ${receipt.map((item) => `<div class="receipt-row"><span>${item.name}</span><strong>${brl.format(item.price)}</strong></div>`).join("")}
    <div class="receipt-total"><span>Total</span><strong>${brl.format(total)}</strong></div>
  `;
}

function wireStaffViews() {
  const titles = {
    overview: ["Central CEDIMAGEM", "Dashboard operacional"],
    crm: ["Relacionamento", "CRM de leads e oportunidades"],
    agenda: ["Agenda", "Controle de exames e unidades"],
    pacientes: ["Pacientes", "Base clínica e histórico"],
    funcionarios: ["Equipe", "Funcionários e setores"],
    estoque: ["Suprimentos", "Controle de estoque"],
    pdv: ["Recepção", "PDV, agendamentos e abertura de caixa"],
  };

  document.querySelectorAll("[data-staff-view]").forEach((button) => {
    button.addEventListener("click", () => {
      const view = button.dataset.staffView;
      document.querySelectorAll("[data-staff-view]").forEach((item) => item.classList.toggle("active", item === button));
      document.querySelectorAll(".staff-view").forEach((section) => section.classList.toggle("active", section.id === view));
      document.querySelector("[data-staff-kicker]").textContent = titles[view][0];
      document.querySelector("[data-staff-title]").textContent = titles[view][1];
      window.scrollTo(0, 0);
    });
  });

  document.querySelector("[data-open-pdv]").addEventListener("click", () => {
    document.querySelector('[data-staff-view="pdv"]').click();
  });
}

if (page === "site") renderSite();
if (page === "client") renderClientPage();
if (page === "staff") renderStaff();

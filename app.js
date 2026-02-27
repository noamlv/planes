const SOURCE_FILE = "informe_planes_gobierno_2026_site.md";
const PARTY_CLASSES = {
  "ahora nacion": "party-ahora",
  "fuerza popular": "party-fuerza",
  "pais para todos": "party-pais",
  "renovacion popular": "party-renovacion",
};

const state = {
  rawMd: "",
  context: "",
  methodology: "",
  parties: [],
  matrix51: { headers: [], rows: [] },
  matrix52: { headers: [], rows: [] },
  matrix53: { headers: [], rows: [] },
  checklist: [],
  profiles: [],
  records: [],
  byKey: new Map(),
  filters: {
    axis: "all",
    party: "all",
    concreteness: "all",
    feasibility: "all",
    concreteOnly: false,
    energyOnly: false,
  },
};

const el = {
  subtitle: document.getElementById("hero-subtitle"),
  stats: document.getElementById("stats-grid"),
  context: document.getElementById("context-content"),
  method: document.getElementById("method-content"),
  axisFilter: document.getElementById("axis-filter"),
  partyFilter: document.getElementById("party-filter"),
  concretenessFilter: document.getElementById("concreteness-filter"),
  feasibilityFilter: document.getElementById("feasibility-filter"),
  concreteOnly: document.getElementById("concrete-only"),
  energyOnly: document.getElementById("energy-only"),
  compareTable: document.getElementById("compare-table"),
  matrix52: document.getElementById("matrix-52"),
  matrix53: document.getElementById("matrix-53"),
  checklist: document.getElementById("energy-checklist"),
  profiles: document.getElementById("energy-profiles"),
  downloadMd: document.getElementById("download-md"),
  downloadJson: document.getElementById("download-json"),
  downloadCsv: document.getElementById("download-csv"),
  printPage: document.getElementById("print-page"),
  navToggle: document.getElementById("nav-toggle"),
  siteNav: document.getElementById("site-nav"),
};

init();

async function init() {
  wireUi();
  const md = await loadMarkdown();
  if (!md) {
    renderLoadError();
    return;
  }

  state.rawMd = md;
  parseAll(md);
  renderAll();
}

function wireUi() {
  el.axisFilter.addEventListener("change", (event) => {
    state.filters.axis = event.target.value;
    renderComparador();
  });

  el.partyFilter.addEventListener("change", (event) => {
    state.filters.party = event.target.value;
    renderComparador();
  });

  el.concretenessFilter.addEventListener("change", (event) => {
    state.filters.concreteness = event.target.value;
    renderComparador();
  });

  el.feasibilityFilter.addEventListener("change", (event) => {
    state.filters.feasibility = event.target.value;
    renderComparador();
  });

  el.concreteOnly.addEventListener("change", (event) => {
    state.filters.concreteOnly = event.target.checked;
    renderComparador();
  });

  el.energyOnly.addEventListener("change", (event) => {
    state.filters.energyOnly = event.target.checked;
    renderComparador();
  });

  el.downloadMd.addEventListener("click", () => {
    triggerDownload(state.rawMd, SOURCE_FILE, "text/markdown");
  });

  el.downloadJson.addEventListener("click", () => {
    const exportData = {
      generated_at: new Date().toISOString(),
      source_file: SOURCE_FILE,
      parties: state.parties,
      matrix_comparator: state.records,
      matrix_strategic: state.matrix52,
      matrix_technical: state.matrix53,
    };
    triggerDownload(JSON.stringify(exportData, null, 2), "comparador_planes_2026_2031.json", "application/json");
  });

  el.downloadCsv.addEventListener("click", () => {
    triggerDownload(matrixToCsv(state.matrix51), "matriz_principal_planes_2026_2031.csv", "text/csv");
  });

  el.printPage.addEventListener("click", () => {
    window.print();
  });

  el.navToggle.addEventListener("click", () => {
    const isExpanded = el.navToggle.getAttribute("aria-expanded") === "true";
    el.navToggle.setAttribute("aria-expanded", String(!isExpanded));
    el.siteNav.classList.toggle("open", !isExpanded);
  });

  el.siteNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      el.siteNav.classList.remove("open");
      el.navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

async function loadMarkdown() {
  try {
    const response = await fetch(SOURCE_FILE);
    if (!response.ok) {
      throw new Error(`No se pudo leer ${SOURCE_FILE}`);
    }
    return await response.text();
  } catch (_error) {
    if (typeof window.REPORT_MD === "string" && window.REPORT_MD.length > 0) {
      return window.REPORT_MD;
    }
    return "";
  }
}

function parseAll(md) {
  const positions = {
    section1: md.indexOf("## 1)"),
    section2: md.indexOf("## 2)"),
    section3: md.indexOf("## 3)"),
    section4: md.indexOf("## 4)"),
    section5: md.indexOf("## 5)"),
    section6: md.indexOf("## 6)"),
    section7: md.indexOf("## 7)"),
  };

  state.context = sliceSafe(md, positions.section1, positions.section2).replace(/^## 1\)[^\n]*\n?/, "").trim();
  state.methodology = sliceSafe(md, positions.section2, positions.section3)
    .replace(/^## 2\)[^\n]*\n?/, "")
    .trim();

  state.parties = parsePartyBlocks(sliceSafe(md, positions.section4, positions.section5));
  state.matrix51 = parseMarkdownTable(sliceSafe(md, md.indexOf("# 5.1)"), md.indexOf("# 5.2)")));
  state.matrix52 = parseMarkdownTable(sliceSafe(md, md.indexOf("# 5.2)"), md.indexOf("# 5.3)")));
  state.matrix53 = parseMarkdownTable(sliceSafe(md, md.indexOf("# 5.3)"), positions.section6));

  const section6 = sliceSafe(md, positions.section6, positions.section7);
  state.checklist = extractBullets(sliceSafe(section6, section6.indexOf("### Qué mirar"), section6.indexOf("### Perfiles")));
  state.profiles = extractBullets(sliceSafe(section6, section6.indexOf("### Perfiles"), section6.length));
  state.records = buildRecords(state.matrix51, state.parties);
  state.byKey = new Map(state.records.map((record) => [`${record.axis}::${record.party}`, record]));
}

function parsePartyBlocks(section4) {
  const headingRegex = /^# 4\.\d\)\s+(.+?)\s+\(`/gm;
  const matches = [...section4.matchAll(headingRegex)];
  const parties = [];

  matches.forEach((match, index) => {
    const name = match[1].trim();
    const start = match.index;
    const end = index + 1 < matches.length ? matches[index + 1].index : section4.length;
    const block = section4.slice(start, end);

    const summary = cleanMarkdownSection(
      extractBetween(block, "## Síntesis general del enfoque del plan", "## Eje 1:"),
    );
    const conclusion = cleanMarkdownSection(
      extractBetween(block, "## Conclusión por partido", "### Conclusión para trabajadores del sector energía"),
    );
    const energyConclusion = cleanMarkdownSection(
      extractBetween(block, "### Conclusión para trabajadores del sector energía", "---"),
    );

    const axisRegex = /## Eje \d:\s([^\n]+)\n([\s\S]*?)(?=\n## Eje \d:|\n## Conclusión por partido|$)/g;
    const axes = [];

    let axisMatch;
    while ((axisMatch = axisRegex.exec(block))) {
      const axisName = axisMatch[1].trim();
      const axisBody = axisMatch[2];
      const strategyMatch = axisBody.match(/\*\*Estrategia[^*]*:\*\*\s*([^\n]+)/);
      const proposalBlock = extractByRegex(axisBody, /### Propuestas[^\n]*\n([\s\S]*?)(?=\n### Lectura técnica|$)/);
      const readingBlock = extractByRegex(axisBody, /### Lectura técnica\n([\s\S]*?)$/);

      axes.push({
        axis: axisName,
        strategy: strategyMatch ? cleanMarkdownInline(strategyMatch[1]) : "No especificado",
        proposals: extractBullets(proposalBlock),
        technicalReading: extractBullets(readingBlock),
        concreteness: findBoldValue(readingBlock, "Concreción") || "No especificado",
        feasibility: findBoldValue(readingBlock, "Viabilidad") || "No especificado",
      });
    }

    parties.push({
      id: slugify(name),
      name,
      summary,
      conclusion,
      energyConclusion,
      axes,
    });
  });

  return parties;
}

function parseMarkdownTable(blockText) {
  const tableLines = blockText
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line.startsWith("|"));

  if (tableLines.length < 2) {
    return { headers: [], rows: [] };
  }

  const headers = parseTableLine(tableLines[0]);
  const rows = [];

  for (let index = 2; index < tableLines.length; index += 1) {
    const line = tableLines[index];
    if (!line || /^\|\s*[-:]+/.test(line)) {
      continue;
    }
    rows.push(parseTableLine(line));
  }

  return { headers, rows };
}

function parseTableLine(line) {
  return line
    .split("|")
    .slice(1, -1)
    .map((cell) => cleanMarkdownInline(cell));
}

function buildRecords(matrix, parties) {
  if (!matrix.headers.length) {
    return [];
  }

  const partyNames = matrix.headers.slice(1);
  const byParty = new Map(parties.map((party) => [normalizeKey(party.name), party]));
  const records = [];

  matrix.rows.forEach((row) => {
    const axis = row[0];
    partyNames.forEach((partyName, partyIndex) => {
      const summary = row[partyIndex + 1] || "";
      const partyData = byParty.get(normalizeKey(partyName));
      const axisData = partyData?.axes.find((item) => normalizeKey(item.axis) === normalizeKey(axis));

      records.push({
        axis,
        party: partyName,
        summary,
        strategy: axisData?.strategy || "No especificado",
        proposals: axisData?.proposals || [],
        technicalReading: axisData?.technicalReading || [],
        concreteness: axisData?.concreteness || "No especificado",
        feasibility: axisData?.feasibility || "No especificado",
        energyConclusion: partyData?.energyConclusion || "",
      });
    });
  });

  return records;
}

function renderAll() {
  el.context.innerHTML = renderMinimalContext();
  el.method.innerHTML = renderMinimalMethodology();

  const subtitle = findFirstLine(state.context, /Comparativo sectorial/i);
  el.subtitle.textContent = subtitle || "Compara propuestas por eje con un enfoque técnico y territorial.";

  renderStats();
  renderFilterOptions();
  renderComparador();
  renderMatrix(el.matrix52, state.matrix52);
  renderMatrix(el.matrix53, state.matrix53);
  renderList(el.checklist, state.checklist);
  renderList(el.profiles, state.profiles);
}

function renderStats() {
  const axes = new Set(state.records.map((record) => record.axis));
  const highConcreteness = state.records.filter((record) => classifyConcreteness(record.concreteness) === "alta").length;
  const stats = [
    { label: "Partidos", value: state.parties.length },
    { label: "Ejes", value: axes.size },
    { label: "Celdas comparadas", value: state.records.length },
    { label: "Concreción alta", value: highConcreteness },
  ];

  el.stats.innerHTML = stats
    .map(
      (item) => `
      <article class="stat-card">
        <span class="stat-number">${item.value}</span>
        <span>${escapeHtml(item.label)}</span>
      </article>
    `,
    )
    .join("");
}

function renderFilterOptions() {
  const axisOptions = ["all", ...new Set(state.records.map((record) => record.axis))];
  const partyOptions = ["all", ...(state.matrix51.headers.slice(1) || [])];

  el.axisFilter.innerHTML = axisOptions
    .map((axis) => `<option value="${escapeAttr(axis)}">${axis === "all" ? "Todos" : escapeHtml(axis)}</option>`)
    .join("");

  el.partyFilter.innerHTML = partyOptions
    .map((party) => `<option value="${escapeAttr(party)}">${party === "all" ? "Todos" : escapeHtml(party)}</option>`)
    .join("");
}

function renderComparador() {
  const selectedParties =
    state.filters.party === "all" ? state.matrix51.headers.slice(1) : [state.filters.party].filter(Boolean);
  const selectedAxes =
    state.filters.axis === "all"
      ? [...new Set(state.records.map((record) => record.axis))]
      : [state.filters.axis].filter(Boolean);

  let rowsHtml = "";
  let visibleCells = 0;

  selectedAxes.forEach((axis) => {
    let rowHasVisibleCell = false;
    let partyCells = "";

    selectedParties.forEach((party) => {
      const key = `${axis}::${party}`;
      const record = state.byKey.get(key);

      if (record && passFilters(record)) {
        rowHasVisibleCell = true;
        visibleCells += 1;
        partyCells += renderActiveCell(record);
      } else {
        partyCells += '<td class="hidden-cell muted">Sin coincidencias</td>';
      }
    });

    if (rowHasVisibleCell) {
      rowsHtml += `
        <tr>
          <td class="axis-col">${escapeHtml(axis)}</td>
          ${partyCells}
        </tr>
      `;
    }
  });

  if (!rowsHtml) {
    rowsHtml = `
      <tr>
        <td class="axis-col">Sin resultados</td>
        <td class="hidden-cell" colspan="${Math.max(selectedParties.length, 1)}">
          Ajusta los filtros para ampliar la comparación.
        </td>
      </tr>
    `;
  }

  el.compareTable.innerHTML = `
    <thead>
      <tr>
        <th>Eje</th>
        ${selectedParties
          .map((party) => `<th class="party-head ${partyClass(party)}">${escapeHtml(party)}</th>`)
          .join("")}
      </tr>
    </thead>
    <tbody>${rowsHtml}</tbody>
  `;
}

function renderActiveCell(record) {
  const partyClassName = partyClass(record.party);

  return `
    <td class="clickable party-cell ${partyClassName}" data-axis="${escapeAttr(record.axis)}" data-party="${escapeAttr(record.party)}">
      <p class="cell-summary">${escapeHtml(record.summary)}</p>
    </td>
  `;
}

function renderMatrix(container, matrix) {
  if (!matrix.headers.length) {
    container.innerHTML = "<p class='muted'>No se pudo cargar esta matriz.</p>";
    return;
  }

  const head = `<tr>${matrix.headers.map((header) => `<th>${escapeHtml(header)}</th>`).join("")}</tr>`;
  const body = matrix.rows
    .map((row) => `<tr>${row.map((cell) => `<td>${escapeHtml(cell)}</td>`).join("")}</tr>`)
    .join("");

  container.innerHTML = `<table><thead>${head}</thead><tbody>${body}</tbody></table>`;
}

function renderList(container, values) {
  container.innerHTML = values.map((value) => `<li>${escapeHtml(value)}</li>`).join("");
}

function passFilters(record) {
  if (state.filters.concreteness !== "all") {
    if (classifyConcreteness(record.concreteness) !== state.filters.concreteness) {
      return false;
    }
  }

  if (state.filters.feasibility !== "all") {
    if (classifyFeasibility(record.feasibility) !== state.filters.feasibility) {
      return false;
    }
  }

  if (state.filters.concreteOnly && !isConcrete(record.concreteness)) {
    return false;
  }

  if (state.filters.energyOnly && !isEnergyRelated(record)) {
    return false;
  }

  return true;
}

function classifyConcreteness(value) {
  const dense = denseKey(primaryLevel(value));
  if (dense.includes("alta") || dense.includes("alto")) {
    return "alta";
  }
  if (dense.includes("baja") || dense.includes("bajo")) {
    return "baja";
  }
  return "media";
}

function classifyFeasibility(value) {
  const dense = denseKey(primaryLevel(value));
  if (dense.includes("mediaalta") || (dense.includes("alta") && dense.includes("media"))) {
    return "media-alta";
  }
  if (dense.includes("mediabaja") || (dense.includes("baja") && dense.includes("media"))) {
    return "media-baja";
  }
  return "media";
}

function isConcrete(value) {
  return classifyConcreteness(value) === "alta";
}

function renderMinimalContext() {
  const objectives = extractBullets(state.context).slice(0, 3);
  const axisCount = new Set(state.records.map((record) => record.axis)).size;
  const partyCount = state.parties.length;

  return `
    <p>Resumen ejecutivo para comparar <strong>${partyCount} partidos</strong> en <strong>${axisCount} ejes</strong>.</p>
    <ul>${objectives.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
  `;
}

function renderMinimalMethodology() {
  const points = extractBullets(state.methodology).slice(0, 4);
  const fallback = firstParagraph(cleanMarkdownSection(state.methodology));
  if (!points.length) {
    return `<p>${escapeHtml(fallback)}</p>`;
  }
  return `
    <p>Lectura técnica basada solo en propuestas explícitas de cada plan.</p>
    <ul>${points.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
  `;
}

function isEnergyRelated(record) {
  if (normalizeKey(record.axis) === normalizeKey("Energía")) {
    return true;
  }
  const text = `${record.summary} ${record.strategy} ${record.energyConclusion}`.toLowerCase();
  return /(energ|gas|transmisi|petro|hidrog|renovable|electric|camisea|oleoduct|h2)/.test(text);
}

function extractBetween(text, startMarker, endMarker) {
  const start = text.indexOf(startMarker);
  if (start === -1) {
    return "";
  }
  const from = start + startMarker.length;
  const end = text.indexOf(endMarker, from);
  if (end === -1) {
    return text.slice(from).trim();
  }
  return text.slice(from, end).trim();
}

function extractByRegex(text, regex) {
  const match = text.match(regex);
  return match ? match[1].trim() : "";
}

function extractBullets(text) {
  return text
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line.startsWith("- "))
    .map((line) => cleanMarkdownInline(line.slice(2)));
}

function cleanMarkdownSection(text) {
  return text
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line && line !== "---")
    .map((line) => line.replace(/^-\s+/, ""))
    .join(" ")
    .replace(/\s+/g, " ")
    .trim();
}

function cleanMarkdownInline(text) {
  return text
    .replace(/\*\*/g, "")
    .replace(/`/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function findBoldValue(text, label) {
  const regex = new RegExp(`\\*\\*${label}:\\*\\*\\s*([^\\n]+)`);
  const match = text.match(regex);
  return match ? cleanMarkdownInline(match[1]) : "";
}

function markdownToHtml(markdown) {
  const lines = markdown.split("\n");
  let index = 0;
  const html = [];

  while (index < lines.length) {
    const current = lines[index].trimEnd();
    const trimmed = current.trim();

    if (!trimmed) {
      index += 1;
      continue;
    }

    if (trimmed === "---") {
      html.push("<hr>");
      index += 1;
      continue;
    }

    const headingMatch = trimmed.match(/^(#{2,4})\s+(.+)/);
    if (headingMatch) {
      const level = Math.min(headingMatch[1].length, 4);
      html.push(`<h${level}>${formatInline(headingMatch[2])}</h${level}>`);
      index += 1;
      continue;
    }

    if (trimmed.startsWith("> ")) {
      const quoteLines = [];
      while (index < lines.length && lines[index].trim().startsWith("> ")) {
        quoteLines.push(lines[index].trim().slice(2));
        index += 1;
      }
      html.push(`<blockquote>${formatInline(quoteLines.join(" "))}</blockquote>`);
      continue;
    }

    if (trimmed.startsWith("- ")) {
      const items = [];
      while (index < lines.length && lines[index].trim().startsWith("- ")) {
        items.push(`<li>${formatInline(lines[index].trim().slice(2))}</li>`);
        index += 1;
      }
      html.push(`<ul>${items.join("")}</ul>`);
      continue;
    }

    const paragraph = [trimmed];
    index += 1;
    while (index < lines.length) {
      const next = lines[index].trim();
      if (!next || /^(#{2,4})\s+/.test(next) || next.startsWith("- ") || next.startsWith("> ") || next === "---") {
        break;
      }
      paragraph.push(next);
      index += 1;
    }

    html.push(`<p>${formatInline(paragraph.join(" "))}</p>`);
  }

  return html.join("\n");
}

function formatInline(text) {
  let output = escapeHtml(text);
  output = output.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  output = output.replace(/`(.+?)`/g, "<code>$1</code>");
  return output;
}

function matrixToCsv(matrix) {
  const rows = [matrix.headers, ...matrix.rows];
  return rows
    .map((row) => row.map((value) => `"${String(value).replace(/"/g, '""')}"`).join(","))
    .join("\n");
}

function triggerDownload(content, fileName, mime) {
  const blob = new Blob([content], { type: `${mime};charset=utf-8` });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = fileName;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
}

function findFirstLine(text, pattern) {
  return text
    .split("\n")
    .map((line) => line.trim())
    .find((line) => pattern.test(line) && !line.startsWith("###") && !line.startsWith("##"));
}

function firstParagraph(text) {
  const sentence = text
    .replace(/\s+/g, " ")
    .trim()
    .split(/\.(?=\s|$)/)[0];
  return sentence ? `${sentence}.` : "";
}

function slugify(value) {
  return normalizeKey(value).replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

function partyClass(partyName) {
  return PARTY_CLASSES[normalizeKey(partyName)] || "";
}

function normalizeKey(value) {
  return String(value || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

function denseKey(value) {
  return normalizeKey(value).replace(/[^a-z0-9]/g, "");
}

function primaryLevel(value) {
  return String(value || "")
    .split(/[;(]/)[0]
    .trim();
}

function sliceSafe(text, start, end) {
  if (start === -1 || start == null) {
    return "";
  }
  if (end == null || end === -1) {
    return text.slice(start);
  }
  return text.slice(start, end);
}

function escapeHtml(value) {
  return String(value || "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function escapeAttr(value) {
  return escapeHtml(value).replaceAll("`", "");
}

function renderLoadError() {
  el.subtitle.textContent = "No se pudo cargar el informe.";
  const message =
    "<p>No se encontró el archivo fuente. Mantén <code>informe_planes_gobierno_2026_site.md</code> en esta misma carpeta.</p>";
  el.context.innerHTML = message;
  el.method.innerHTML = message;
}

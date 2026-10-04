(function () {
  const data = window.SEARCH_INDEX || [];
  const searchInput = document.getElementById("search");
  const resultsEl = document.getElementById("results");
  const countEl = document.getElementById("count");
  const chaptersEl = document.getElementById("chapters");
  const layoutEl = document.querySelector(".layout");
  const cheatsheetEl = document.getElementById("cheatsheet");
  const cheatsheetBtn = document.getElementById("cheatsheet-btn");

  // Cheat Sheet -- nje faqe statike e vecante ("cili model kur"), jo rezultat kerkimi.
  // Duke klikuar butonin fsheh layout-in normal (sidebar + rezultate) dhe shfaq
  // #cheatsheet; cdo nderveprim tjeter (shkruajtje ne kerkim, klikim chip) kthehet
  // automatikisht ne pamjen normale te kerkimit.
  function setCheatsheetMode(active) {
    cheatsheetEl.hidden = !active;
    layoutEl.hidden = active;
    cheatsheetBtn.classList.toggle("active", active);
  }

  cheatsheetBtn.addEventListener("click", () => {
    setCheatsheetMode(cheatsheetEl.hidden);
  });

  // Numri i kapitullit nxirret nga titulli -- mbulon "Kapitulli N: ..." dhe
  // titujt e hyrjes tipi "01. ..." (te cileve u jepet N - 0.5 qe te renditen
  // pare, para "Kapitulli N" perkates).
  function chapterSortKey(title) {
    const kap = title.match(/^Kapitulli\s+(\d+)/i);
    if (kap) return parseInt(kap[1], 10);
    const lead = title.match(/^(\d+)\./);
    if (lead) return parseInt(lead[1], 10) - 0.5;
    return Number.MAX_SAFE_INTEGER;
  }

  // Kurset (p.sh. "Data Analyst", "ML") jane grupi i pare i renditjes ne sidebar --
  // rendi i tyre vjen nga rendi i shfaqjes se pare ne data (qe perputhet me rendin
  // alfabetik te folder-ave book/<Kursi>/, shih build_search_index.py).
  const courseNames = [...new Set(data.map((e) => e.course))];
  const courseChapters = {};
  for (const course of courseNames) {
    courseChapters[course] = [...new Set(data.filter((e) => e.course === course).map((e) => e.chapter))].sort(
      (a, b) => chapterSortKey(a) - chapterSortKey(b)
    );
  }

  let activeCourse = null;
  let activeChapter = null;
  // Sidebar-i eshte nje "dropdown" per kurs -- default: te dyja (te gjitha kurset) hapur,
  // qe permbajtja te jete e dukshme qysh ne fillim; kliko titullin e kursit per me e mbyllur.
  const expandedCourses = new Set(courseNames);

  const DIACRITICS = { "Ë": "E", "ë": "e", "Ç": "C", "ç": "c" };

  function normalize(s) {
    return (s || "")
      .split("")
      .map((ch) => DIACRITICS[ch] || ch)
      .join("")
      .toLowerCase();
  }

  function escapeHtml(s) {
    return (s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  // Marker sentinels used to survive HTML-escaping and markdown-lite formatting
  // untouched, so match-highlighting can be inserted before either pass and
  // resolved into real <mark> tags at the very end.
  const MARK_OPEN = "";
  const MARK_CLOSE = "";

  function markMatches(rawText, query) {
    const raw = rawText || "";
    if (!query) return raw;
    const normRaw = normalize(raw);
    const idx = [];
    let pos = normRaw.indexOf(query);
    while (pos !== -1) {
      idx.push(pos);
      pos = normRaw.indexOf(query, pos + query.length);
    }
    if (idx.length === 0) return raw;
    let out = "";
    let last = 0;
    for (const i of idx) {
      out += raw.slice(last, i) + MARK_OPEN + raw.slice(i, i + query.length) + MARK_CLOSE;
      last = i + query.length;
    }
    out += raw.slice(last);
    return out;
  }

  // Formula matematikore (block.lang === "math"): kodi eshte LaTeX real, jo tekst
  // per te highlight-uar -- rendohet direkt me KaTeX (i ngarkuar lokalisht, pa internet).
  function renderMath(latex) {
    if (typeof katex === "undefined") return escapeHtml(latex);
    try {
      return katex.renderToString(latex, { displayMode: true, throwOnError: false });
    } catch (e) {
      return escapeHtml(latex);
    }
  }

  // Formula matematikore INLINE, brenda nje fjalie (p.sh. "koeficienti \(b_1\)") --
  // konvencion: \( ... \) (delimiter standard LaTeX, i papërdorur gjetkë ne tekst,
  // ndryshe nga "$" i cili tashme perdoret per shuma parash ne liber). Rendohet me
  // KaTeX ne menyre jo-display (brenda rrjedhes se tekstit, jo si bllok i vecante).
  function renderInlineMath(latex) {
    if (typeof katex === "undefined") return escapeHtml(latex);
    try {
      return katex.renderToString(latex, { displayMode: false, throwOnError: false });
    } catch (e) {
      return escapeHtml(latex);
    }
  }

  // Gjuhet per te cilat kemi nje "grammar" te ngarkuar lokalisht per syntax highlighting
  // (shih vendor/highlightjs/) -- error/output/text mbeten thjeshte, pa ngjyra.
  const HLJS_LANGS = new Set(["python", "sql", "r"]);

  // Search-highlight brenda nje blloku kodi PASI hljs e ka ndare tekstin ne <span>-e --
  // ecim neper te gjithe text node-t (pavaresisht thellesise se nested span-eve).
  // I ndertojme si NJE string te vetem (me offset per cdo node) sepse nje query mund
  // te shtrihet PERTEJ kufirit te nje token-i te vecante te hljs (p.sh. "lm(formula"
  // ndahet nga hljs ne disa <span>-e te ndryshme) -- kerkimi thjesht brenda 1 node-i
  // do e humbte nje rast te tille.
  function markInNode(container, query) {
    if (!query) return;
    const walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT);
    const textNodes = [];
    let node;
    while ((node = walker.nextNode())) textNodes.push(node);
    if (!textNodes.length) return;

    let fullNorm = "";
    const ranges = []; // { node, start, end } -- offset brenda fullNorm
    for (const tn of textNodes) {
      const norm = normalize(tn.nodeValue);
      ranges.push({ node: tn, start: fullNorm.length, end: fullNorm.length + norm.length });
      fullNorm += norm;
    }

    const matches = [];
    let pos = fullNorm.indexOf(query);
    while (pos !== -1) {
      matches.push([pos, pos + query.length]);
      pos = fullNorm.indexOf(query, pos + query.length);
    }
    if (!matches.length) return;

    // Per cdo text node, mblidh nenpjeset lokale per t'u mbeshtjellë me <mark>
    // (nje match mund te preke 1+ node te ndryshem).
    const cuts = new Map();
    for (const [mStart, mEnd] of matches) {
      for (const r of ranges) {
        const overlapStart = Math.max(mStart, r.start);
        const overlapEnd = Math.min(mEnd, r.end);
        if (overlapStart < overlapEnd) {
          if (!cuts.has(r.node)) cuts.set(r.node, []);
          cuts.get(r.node).push([overlapStart - r.start, overlapEnd - r.start]);
        }
      }
    }

    for (const [textNode, spans] of cuts) {
      spans.sort((a, b) => a[0] - b[0]);
      const text = textNode.nodeValue;
      const frag = document.createDocumentFragment();
      let last = 0;
      for (const [s, e] of spans) {
        if (s > last) frag.appendChild(document.createTextNode(text.slice(last, s)));
        const markEl = document.createElement("mark");
        markEl.textContent = text.slice(s, e);
        frag.appendChild(markEl);
        last = e;
      }
      if (last < text.length) frag.appendChild(document.createTextNode(text.slice(last)));
      textNode.parentNode.replaceChild(frag, textNode);
    }
  }

  // Thirret PASI karta eshte fut ne DOM (innerHTML) -- ngjyros sintaksen (nese ka
  // grammar) dhe pastaj shton highlight-in e kerkimit mbi rezultatin.
  function enhanceCodeBlocks(container, query) {
    container.querySelectorAll("pre > code[data-lang]").forEach((codeEl) => {
      const lang = codeEl.getAttribute("data-lang");
      if (HLJS_LANGS.has(lang) && typeof hljs !== "undefined") {
        try { hljs.highlightElement(codeEl); } catch (e) { /* mbetet tekst i thjeshte */ }
      }
      markInNode(codeEl, query);
    });
  }

  function fallbackCopy(text) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); } catch (e) { /* injoro */ }
    document.body.removeChild(ta);
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).catch(() => fallbackCopy(text));
    } else {
      fallbackCopy(text);
    }
  }

  function resolveMarks(html) {
    return html.split(MARK_OPEN).join("<mark>").split(MARK_CLOSE).join("</mark>");
  }

  // Plain text (title, code blocks): highlight matches, no markdown formatting.
  function highlight(text, query) {
    return resolveMarks(escapeHtml(markMatches(text, query)));
  }

  function inlineFormat(escapedLine) {
    return escapedLine
      .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
      .replace(/`([^`]+)`/g, "<code>$1</code>")
      .replace(/\\\((.+?)\\\)/g, (_, latex) => renderInlineMath(latex));
  }

  // Markdown-table detection: a "|...|" row eshte titull tabele VETEM nese rreshti
  // pasardhes eshte nje rresht ndarës GFM te vlefshem (vetem "-", ":", "|", hapësira,
  // p.sh. "|---|---|" ose "|:--|--:|"). Kjo shmang trajtimin gabimisht si tabele te
  // ndonje rreshti teksti qe thjesht permban "|".
  function splitTableRow(line) {
    let t = line.trim();
    if (t.startsWith("|")) t = t.slice(1);
    if (t.endsWith("|")) t = t.slice(0, -1);
    return t.split("|").map((c) => c.trim());
  }

  function isTableSeparatorRow(line) {
    const cells = splitTableRow(line);
    return cells.length > 0 && cells.every((c) => /^:?-{1,}:?$/.test(c));
  }

  // Definition text: a small markdown-lite renderer for the subset actually used
  // in the book (### sub-headings, "- "/"N. " lists, "> " notes, "|a|b|" tables,
  // **bold**, `code`, \(inline math\)).
  function renderDefinition(rawText, query) {
    const escapedLines = escapeHtml(markMatches(rawText, query)).split("\n");
    const blocks = [];
    let para = [];
    let list = null; // { tag: 'ul'|'ol', items: [] }

    const flushPara = () => {
      if (para.length) { blocks.push(`<p>${inlineFormat(para.join(" "))}</p>`); para = []; }
    };
    const flushList = () => {
      if (list) {
        blocks.push(`<${list.tag}>${list.items.map((i) => `<li>${inlineFormat(i)}</li>`).join("")}</${list.tag}>`);
        list = null;
      }
    };

    for (let idx = 0; idx < escapedLines.length; idx++) {
      const line = escapedLines[idx];
      const trimmed = line.trim();
      if (!trimmed) { flushPara(); flushList(); continue; }

      if (
        trimmed.includes("|") &&
        idx + 1 < escapedLines.length &&
        isTableSeparatorRow(escapedLines[idx + 1])
      ) {
        flushPara(); flushList();
        const headerCells = splitTableRow(trimmed);
        idx += 2; // kalon rreshtin e titullit + rreshtin ndarës
        const rows = [];
        while (idx < escapedLines.length && escapedLines[idx].trim().includes("|")) {
          rows.push(splitTableRow(escapedLines[idx]));
          idx++;
        }
        idx--; // kompenson idx++ e loop-ut kryesor
        const thead = `<thead><tr>${headerCells.map((c) => `<th>${inlineFormat(c)}</th>`).join("")}</tr></thead>`;
        const tbody = `<tbody>${rows
          .map((r) => `<tr>${r.map((c) => `<td>${inlineFormat(c)}</td>`).join("")}</tr>`)
          .join("")}</tbody>`;
        blocks.push(`<div class="table-wrap"><table>${thead}${tbody}</table></div>`);
        continue;
      }

      const heading = trimmed.match(/^###\s+(.*)$/);
      if (heading) { flushPara(); flushList(); blocks.push(`<h3>${inlineFormat(heading[1])}</h3>`); continue; }

      const note = trimmed.match(/^&gt;\s?(.*)$/);
      if (note) { flushPara(); flushList(); blocks.push(`<p class="note">${inlineFormat(note[1])}</p>`); continue; }

      const bullet = trimmed.match(/^[-*]\s+(.*)$/);
      const ordered = trimmed.match(/^\d+\.\s+(.*)$/);
      if (bullet || ordered) {
        flushPara();
        const tag = bullet ? "ul" : "ol";
        if (list && list.tag !== tag) flushList();
        if (!list) list = { tag, items: [] };
        list.items.push((bullet || ordered)[1]);
        continue;
      }

      flushList();
      para.push(trimmed);
    }
    flushPara();
    flushList();
    return resolveMarks(blocks.join(""));
  }

  function renderChips() {
    chaptersEl.innerHTML = "";
    const allChip = document.createElement("span");
    allChip.className = "chip all-chip" + (!activeCourse && !activeChapter ? " active" : "");
    allChip.textContent = "Te gjitha";
    allChip.onclick = () => { activeCourse = null; activeChapter = null; render(); };
    chaptersEl.appendChild(allChip);

    for (const course of courseNames) {
      const group = document.createElement("div");
      group.className = "course-group";

      const isExpanded = expandedCourses.has(course);
      const header = document.createElement("div");
      header.className = "course-header" + (activeCourse === course && !activeChapter ? " active" : "");
      const caret = document.createElement("span");
      caret.className = "caret";
      caret.textContent = isExpanded ? "▾" : "▸";
      const name = document.createElement("span");
      name.textContent = course;
      header.appendChild(caret);
      header.appendChild(name);
      header.onclick = () => {
        if (expandedCourses.has(course)) expandedCourses.delete(course);
        else expandedCourses.add(course);
        activeCourse = course;
        activeChapter = null;
        render();
      };
      group.appendChild(header);

      if (isExpanded) {
        const list = document.createElement("div");
        list.className = "course-chapters";
        for (const ch of courseChapters[course]) {
          const chip = document.createElement("span");
          chip.className = "chip" + (activeChapter === ch ? " active" : "");
          chip.textContent = ch;
          chip.onclick = (ev) => {
            ev.stopPropagation();
            activeCourse = course;
            activeChapter = activeChapter === ch ? null : ch;
            render();
          };
          list.appendChild(chip);
        }
        group.appendChild(list);
      }

      chaptersEl.appendChild(group);
    }
  }

  function render() {
    setCheatsheetMode(false);
    renderChips();
    const raw = searchInput.value.trim();
    const query = normalize(raw);

    let matches = data.filter((e) => {
      if (activeCourse && e.course !== activeCourse) return false;
      if (activeChapter && e.chapter !== activeChapter) return false;
      if (!query) return true;
      return e._search.includes(query);
    });

    countEl.textContent = matches.length ? `${matches.length} rezultate` : "";
    resultsEl.innerHTML = "";

    if (matches.length === 0) {
      resultsEl.innerHTML = '<div class="empty">Asnje rezultat. Provo nje term tjeter.</div>';
      return;
    }

    for (const e of matches) {
      const card = document.createElement("div");
      card.className = "card";

      let html = `<div class="breadcrumb">${escapeHtml(e.course)} / ${escapeHtml(e.chapter)}</div>`;
      html += `<h2>${highlight(e.title, query)}</h2>`;
      if (e.definition) {
        html += renderDefinition(e.definition, query);
      }
      for (const block of e.blocks || []) {
        const cls = "lang-label lang-" + escapeHtml(block.lang || "text");
        if (block.lang === "math") {
          const rendered = renderMath(block.code);
          html += `<div class="${cls}">${escapeHtml(block.label)}</div><div class="math-block">${rendered}</div>`;
        } else if (block.lang === "svg") {
          // Diagram: kodi SVG eshte shkruar nga ne (jo input perdoruesi), rendohet
          // DIREKT si HTML (jo i escaped) qe ngjyrat "currentColor"/var(--...) brenda
          // SVG-se te trashegojne temen (e erret/e celet) te faqes automatikisht.
          html += `<div class="${cls}">${escapeHtml(block.label)}</div><div class="diagram-block">${block.code}</div>`;
        } else {
          const langAttr = escapeHtml(block.lang || "text");
          html += `<div class="${cls}">${escapeHtml(block.label)}</div>` +
            `<div class="code-block">` +
            `<button class="copy-btn" type="button">Kopjo</button>` +
            `<pre class="block-${langAttr}"><code data-lang="${langAttr}" class="language-${langAttr}">${escapeHtml(block.code)}</code></pre>` +
            `</div>`;
        }
      }

      card.innerHTML = html;
      resultsEl.appendChild(card);
      enhanceCodeBlocks(card, query);
    }
  }

  // Delegim eventesh: nje listener i vetem per te gjitha butonat "Kopjo", pasi
  // resultsEl rindertohet plotesisht (innerHTML) ne cdo render().
  resultsEl.addEventListener("click", (ev) => {
    const btn = ev.target.closest(".copy-btn");
    if (!btn) return;
    const codeEl = btn.closest(".code-block").querySelector("code");
    copyText(codeEl.textContent);
    const original = btn.textContent;
    btn.textContent = "Kopjuar!";
    btn.classList.add("copied");
    setTimeout(() => {
      btn.textContent = original;
      btn.classList.remove("copied");
    }, 1500);
  });

  searchInput.addEventListener("input", render);
  render();
})();

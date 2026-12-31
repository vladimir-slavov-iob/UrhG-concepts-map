(() => {
  "use strict";

  const data = window.UrhGData;
  if (!data) {
    document.documentElement.dataset.appError = "Legal data could not be loaded.";
    return;
  }

  const { concepts } = data;
  const conceptsById = new Map(concepts.map((concept) => [concept.id, concept]));
  const diagram = document.getElementById("diagram");
  const nodes = [...document.querySelectorAll(".concept-node")];
  const relationships = [...document.querySelectorAll("[data-concepts]")];
  const tooltip = document.getElementById("concept-tooltip");
  const inspector = document.getElementById("inspector");
  const inspectorContent = document.getElementById("inspector-content");
  const main = document.querySelector("main");
  const mobileQuery = window.matchMedia("(max-width: 900px), (pointer: coarse)");
  const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

  let selectedId = null;
  let previewId = null;
  let previewNode = null;
  let hideTimer = null;
  let zoom = 100;

  function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function externalLink(label, url, className = "") {
    const link = element("a", className, label);
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    return link;
  }

  function closeButton(label) {
    const button = element("button", "", "×");
    button.type = "button";
    button.setAttribute("aria-label", label);
    return button;
  }

  function languageSection(excerpt, compact) {
    const section = element("section", "language-section");
    section.lang = "de";

    const heading = element("div", "language-heading");
    heading.append(
      element("span", "language-label", "Deutsch · Original"),
      element("span", "section-reference", excerpt.sectionDe)
    );
    section.append(heading);

    for (const paragraph of excerpt.de.split(/\n\n+/)) {
      section.append(element("p", "legal-text", paragraph));
    }

    const germanSource = externalLink("Read German provision ↗", excerpt.sourceDe);
    const englishSource = externalLink("Read English translation ↗", excerpt.sourceEn);
    if (compact) {
      germanSource.tabIndex = -1;
      englishSource.tabIndex = -1;
    }
    const links = element("div", "source-links");
    links.append(germanSource, englishSource);
    section.append(links);
    return section;
  }

  function conceptHeader(concept, mode) {
    const header = element("div", mode === "tooltip" ? "tooltip-header" : "inspector-topline");
    if (mode === "tooltip") {
      const titleGroup = element("div");
      const titleRow = element("div", "tooltip-title-row");
      titleRow.append(
        element("h2", "", concept.nameEn),
        element("span", "tooltip-german-name", concept.nameDe)
      );
      titleGroup.append(titleRow);
      const close = closeButton("Close preview");
      close.className = "tooltip-close";
      close.addEventListener("click", hidePreview);
      header.append(titleGroup, close);
    } else {
      const close = closeButton("Clear selected concept");
      close.className = "inspector-close";
      close.addEventListener("click", clearSelection);
      header.append(close);
    }
    return header;
  }

  function renderTooltip(concept) {
    const inner = element("div", "tooltip-inner");
    inner.append(conceptHeader(concept, "tooltip"));

    for (const excerpt of concept.excerpts) {
      const languages = element("div", "tooltip-languages");
      languages.append(languageSection(excerpt, true));
      inner.append(languages);
    }

    inner.append(element("p", "tooltip-hint", "Select the concept to keep the German text open."));
    tooltip.replaceChildren(inner);
  }

  function renderInspector(concept) {
    const detail = element("article", "inspector-detail");
    detail.append(conceptHeader(concept, "inspector"));
    detail.append(element("h2", "", concept.nameEn));
    const germanName = element("p", "inspector-german-name", concept.nameDe);
    germanName.lang = "de";
    detail.append(germanName);

    const legal = element("div", "inspector-legal");
    for (const excerpt of concept.excerpts) {
      legal.append(languageSection(excerpt, false));
    }
    detail.append(legal);

    if (concept.related?.length) {
      const related = element("div", "related-links");
      for (const item of concept.related) {
        related.append(externalLink(`${item.label} ↗`, item.url));
      }
      detail.append(related);
    }

    inspectorContent.replaceChildren(detail);
    main.classList.add("has-selection");
    inspector.hidden = false;
    inspectorContent.hidden = false;
  }

  function relatedConceptIds(id) {
    const related = new Set([id]);
    for (const relationship of relationships) {
      const ids = relationship.dataset.concepts.split(" ");
      if (ids.includes(id)) ids.forEach((relatedId) => related.add(relatedId));
    }
    return related;
  }

  function updateDiagram(activeId = previewId || selectedId) {
    const related = activeId ? relatedConceptIds(activeId) : new Set();
    diagram.classList.toggle("has-active", Boolean(activeId));

    for (const node of nodes) {
      const id = node.dataset.concept;
      node.classList.toggle("is-active", id === activeId);
      node.classList.toggle("is-selected", id === selectedId);
      node.classList.toggle("is-dimmed", Boolean(activeId) && !related.has(id));
      if (id === selectedId) {
        node.setAttribute("aria-pressed", "true");
      } else {
        node.setAttribute("aria-pressed", "false");
      }
    }

    for (const relationship of relationships) {
      const ids = relationship.dataset.concepts.split(" ");
      relationship.classList.toggle("is-related", Boolean(activeId) && ids.includes(activeId));
      relationship.classList.toggle("is-dimmed", Boolean(activeId) && !ids.includes(activeId));
    }
  }

  function positionTooltip() {
    if (!previewNode || tooltip.hidden || mobileQuery.matches) return;
    const anchor = previewNode.getBoundingClientRect();
    const box = tooltip.getBoundingClientRect();
    const margin = 12;
    const gap = 14;
    let left = anchor.right + gap;

    if (left + box.width > window.innerWidth - margin) {
      left = anchor.left - box.width - gap;
    }
    if (left < margin) {
      left = Math.min(Math.max(margin, anchor.left), window.innerWidth - box.width - margin);
    }

    let top = anchor.top - 8;
    if (top + box.height > window.innerHeight - margin) {
      top = window.innerHeight - box.height - margin;
    }
    top = Math.max(margin, top);
    left = Math.max(margin, Math.min(left, window.innerWidth - box.width - margin));

    tooltip.style.left = `${Math.round(left)}px`;
    tooltip.style.top = `${Math.round(top)}px`;
  }

  function cancelHide() {
    window.clearTimeout(hideTimer);
  }

  function showPreview(conceptId, node) {
    cancelHide();
    if (mobileQuery.matches || !conceptsById.has(conceptId)) return;
    previewId = conceptId;
    previewNode = node;
    renderTooltip(conceptsById.get(conceptId));
    tooltip.hidden = false;
    tooltip.setAttribute("aria-hidden", "false");
    nodes.forEach((item) => item.removeAttribute("aria-describedby"));
    node.setAttribute("aria-describedby", "concept-tooltip");
    updateDiagram(conceptId);
    window.requestAnimationFrame(positionTooltip);
  }

  function hidePreview() {
    cancelHide();
    previewId = null;
    previewNode = null;
    tooltip.hidden = true;
    tooltip.setAttribute("aria-hidden", "true");
    tooltip.style.left = "";
    tooltip.style.top = "";
    nodes.forEach((item) => item.removeAttribute("aria-describedby"));
    updateDiagram(selectedId);
  }

  function scheduleHide() {
    cancelHide();
    hideTimer = window.setTimeout(hidePreview, 140);
  }

  function updateUrl(id) {
    const url = new URL(window.location.href);
    if (id) {
      url.hash = id;
    } else {
      url.hash = "";
    }
    window.history.replaceState(null, "", `${url.pathname}${url.search}${url.hash}`);
  }

  function selectConcept(id, options = {}) {
    const concept = conceptsById.get(id);
    if (!concept) return;
    selectedId = id;
    renderInspector(concept);
    updateDiagram(previewId || selectedId);
    if (options.updateUrl !== false) updateUrl(id);
    if (options.scroll && mobileQuery.matches) {
      inspector.scrollIntoView({ behavior: reducedMotionQuery.matches ? "auto" : "smooth", block: "start" });
    }
  }

  function clearSelection() {
    selectedId = null;
    hidePreview();
    main.classList.remove("has-selection");
    inspector.hidden = true;
    inspectorContent.hidden = true;
    inspectorContent.replaceChildren();
    updateDiagram(null);
    updateUrl(null);
  }

  for (const node of nodes) {
    const id = node.dataset.concept;
    node.addEventListener("pointerenter", () => showPreview(id, node));
    node.addEventListener("pointerleave", scheduleHide);
    node.addEventListener("focus", () => showPreview(id, node));
    node.addEventListener("blur", scheduleHide);
    node.addEventListener("click", () => {
      selectConcept(id, { scroll: true });
      showPreview(id, node);
    });
    node.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        selectConcept(id, { scroll: true });
        showPreview(id, node);
      }
    });
  }

  tooltip.addEventListener("pointerenter", cancelHide);
  tooltip.addEventListener("pointerleave", scheduleHide);

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !tooltip.hidden) {
      hidePreview();
      if (selectedId) nodes.find((node) => node.dataset.concept === selectedId)?.focus();
    }
  });

  document.addEventListener("pointerdown", (event) => {
    if (!tooltip.hidden && !tooltip.contains(event.target) && !event.target.closest?.(".concept-node")) {
      hidePreview();
    }
  });

  window.addEventListener("resize", positionTooltip);
  window.addEventListener("scroll", positionTooltip, { passive: true });
  document.getElementById("concept-map").addEventListener("scroll", positionTooltip, { passive: true });
  mobileQuery.addEventListener("change", () => {
    if (mobileQuery.matches) hidePreview();
  });

  function setZoom(nextZoom) {
    zoom = Math.max(80, Math.min(160, nextZoom));
    diagram.style.width = `${zoom}%`;
    document.getElementById("zoom-level").value = `${zoom}%`;
    document.getElementById("zoom-out").disabled = zoom === 80;
    document.getElementById("zoom-in").disabled = zoom === 160;
    window.requestAnimationFrame(positionTooltip);
  }

  document.getElementById("zoom-out").addEventListener("click", () => setZoom(zoom - 20));
  document.getElementById("zoom-in").addEventListener("click", () => setZoom(zoom + 20));
  document.getElementById("zoom-reset").addEventListener("click", () => setZoom(100));

  function selectFromHash() {
    let id = "";
    try {
      id = decodeURIComponent(window.location.hash.slice(1));
    } catch {
      return;
    }
    if (conceptsById.has(id)) selectConcept(id, { updateUrl: false });
  }

  window.addEventListener("hashchange", selectFromHash);
  setZoom(100);
  selectFromHash();
  document.documentElement.dataset.appReady = "true";
})();

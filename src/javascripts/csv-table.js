class CsvTable extends HTMLElement {
  connectedCallback() {
    if (this.dataset.loaded) return;
    this.dataset.loaded = "true";
    this.classList.add("csv-table");
    this.loadTable();
  }

  async loadTable() {
    const source = this.getAttribute("src");
    const caption = this.getAttribute("caption") || "CSV data";
    const pageSize = Number.parseInt(
      this.getAttribute("page-size") || "15",
      10,
    );

    const toolbar = document.createElement("div");
    toolbar.className = "csv-table__toolbar";
    const search = document.createElement("input");
    search.type = "search";
    search.placeholder = "Search";
    search.setAttribute("aria-label", `Search ${caption}`);
    toolbar.append(search);

    const summary = document.createElement("span");
    summary.className = "csv-table__summary";
    summary.setAttribute("aria-live", "polite");
    summary.textContent = "Loading…";
    toolbar.append(summary);

    const tableElement = document.createElement("div");
    tableElement.setAttribute("aria-label", caption);
    const status = document.createElement("p");
    status.className = "csv-table__status";
    status.setAttribute("role", "status");
    status.textContent = "Loading table…";
    const sourceLink = document.createElement("a");
    sourceLink.href = source || "#";
    sourceLink.textContent = "Download " + caption + " (CSV)";
    sourceLink.setAttribute("download", this.getAttribute("download") || "");
    this.replaceChildren(toolbar, status, sourceLink, tableElement);

    try {
      if (!source)
        throw new Error("Add a src attribute with the path to a CSV file.");
      const response = await fetch(source);
      if (!response.ok)
        throw new Error(`Could not load the CSV (${response.status}).`);

      const footer = document.createElement("div");
      footer.className = "tabulator-footer";
      const downloadButton = document.createElement("button");
      downloadButton.type = "button";
      downloadButton.className = "csv-table__download";
      downloadButton.textContent = "Download data";
      footer.append(downloadButton);

      const table = new Tabulator(tableElement, {
        data: await response.text(),
        importFormat: "csv",
        autoColumns: true,
        layout: "fitDataStretch",
        pagination: true,
        paginationSize: pageSize > 0 ? pageSize : 10,
        paginationSizeSelector: true,
        footerElement: footer,
      });

      table.on("tableBuilt", () => {
        // Keep only row groups inside the grid; pagination is a separate control group.
        const holder = tableElement.querySelector(".tabulator-tableholder");
        const rows = tableElement.querySelector(".tabulator-table");
        const tableFooter = tableElement.querySelector(".tabulator-footer");
        tableElement.removeAttribute("aria-owns");
        if (holder) holder.setAttribute("role", "rowgroup");
        if (rows) rows.setAttribute("role", "presentation");
        if (tableFooter) tableElement.after(tableFooter);
      });

      // A native, paginated table is available alongside the virtualized grid.
      const simpleView = document.createElement("details");
      const simpleSummary = document.createElement("summary");
      simpleSummary.textContent = "Read " + caption + " as a simple table";
      const scroll = document.createElement("div");
      scroll.className = "csv-table__simple";
      scroll.tabIndex = 0;
      scroll.setAttribute("role", "region");
      scroll.setAttribute("aria-label", caption);
      const nativeTable = document.createElement("table");
      scroll.append(nativeTable);
      const previous = document.createElement("button");
      previous.type = "button";
      previous.textContent = "Previous rows";
      const next = document.createElement("button");
      next.type = "button";
      next.textContent = "Next rows";
      const pageStatus = document.createElement("span");
      pageStatus.setAttribute("role", "status");
      let simplePage = 0;
      function renderSimpleTable() {
        if (!simpleView.open) return;
        const rows = table.getData("active");
        const columns = table.getColumns().map(column => column.getField());
        const size = pageSize > 0 ? pageSize : 10;
        simplePage = Math.max(0, Math.min(simplePage, Math.ceil(rows.length / size) - 1));
        nativeTable.replaceChildren();
        const title = nativeTable.createCaption();
        title.textContent = caption;
        const header = nativeTable.createTHead().insertRow();
        columns.forEach(column => { const cell = document.createElement("th"); cell.scope = "col"; cell.textContent = column; header.append(cell); });
        const body = nativeTable.createTBody();
        rows.slice(simplePage * size, (simplePage + 1) * size).forEach(row => {
          const tr = body.insertRow();
          columns.forEach(column => { tr.insertCell().textContent = row[column] ?? ""; });
        });
        previous.disabled = simplePage === 0;
        next.disabled = (simplePage + 1) * size >= rows.length;
        pageStatus.textContent = rows.length ? " Rows " + (simplePage * size + 1) + "–" + Math.min((simplePage + 1) * size, rows.length) + " of " + rows.length + " " : "No matching rows";
      }
      previous.addEventListener("click", () => { simplePage--; renderSimpleTable(); });
      next.addEventListener("click", () => { simplePage++; renderSimpleTable(); });
      simpleView.addEventListener("toggle", renderSimpleTable);
      simpleView.append(simpleSummary, scroll, previous, pageStatus, next);
      this.append(simpleView);
      table.on("dataFiltered", () => { simplePage = 0; renderSimpleTable(); });
      table.on("dataSorted", renderSimpleTable);
      table.on("dataProcessed", () => {
        summary.textContent = `${table.getDataCount().toLocaleString()} rows · ${table.getColumns().length} columns`;
      });
      downloadButton.addEventListener("click", () => {
        const filename = caption.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "data";
        table.download("csv", this.getAttribute("download") || `${filename}.csv`, {}, "all");
      });
      search.addEventListener("input", () => {
        const query = search.value.trim().toLocaleLowerCase();
        table.setFilter((row) =>
          Object.values(row).some((value) =>
            String(value).toLocaleLowerCase().includes(query),
          ),
        );
      });
      status.remove();
    } catch (error) {
      status.className = "csv-table__status csv-table__error";
      status.setAttribute("role", "alert");
      status.textContent =
        error instanceof Error
          ? error.message
          : "Could not load this CSV file.";
    }
  }
}

if (!customElements.get("csv-table"))
  customElements.define("csv-table", CsvTable);

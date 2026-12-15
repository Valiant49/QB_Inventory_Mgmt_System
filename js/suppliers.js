/* Suppliers list page: Add Supplier modal + search / filter / sort. */

/* Add Supplier modal (kept as globals so the existing onclick="" attributes keep working) */
function showForm() {
    const modal = document.getElementById("supplier-modal");
    modal.showModal();
}

function hideForm() {
    const modal = document.getElementById("supplier-modal");
    modal.close();
}

document.addEventListener("DOMContentLoaded", function () {
    /* ---------- Modal niceties ---------- */
    const modal = document.getElementById("supplier-modal");
    if (modal) {
        // Click on the dark backdrop closes the modal (the dialog has no padding, so only the backdrop hits it)
        modal.addEventListener("click", function (e) {
            if (e.target === modal) hideForm();
        });
        // Start fresh each time it is opened again (also runs on Esc)
        modal.addEventListener("close", function () {
            modal.querySelector("form").reset();
        });
    }

    /* ---------- Search, filter and sort ---------- */
    const table = document.getElementById("suppliers-table");
    if (!table) return;

    const tbody = table.tBodies[0];
    const rows = Array.from(tbody.querySelectorAll("tr[data-code]"));
    const empty = document.getElementById("suppliers-empty");
    const count = document.getElementById("suppliers-count");
    const search = document.getElementById("suppliers-search");
    const type = document.getElementById("suppliers-type");
    const status = document.getElementById("suppliers-status");
    const sortHeaders = table.querySelectorAll("th[aria-sort]");
    let sort = { key: null, dir: "ascending" };

    function apply() {
        const q = search.value.trim().toLowerCase();
        let shown = 0;
        rows.forEach(function (row) {
            const match =
                (!q || row.dataset.search.includes(q)) &&
                (!type.value || row.dataset.type === type.value) &&
                (!status.value || row.dataset.status === status.value);
            row.hidden = !match;
            if (match) shown++;
        });
        empty.hidden = shown !== 0;
        count.textContent = "Showing " + shown + " of " + rows.length + " suppliers";
    }

    function applySort() {
        const factor = sort.dir === "ascending" ? 1 : -1;
        rows.sort(function (a, b) {
            return a.dataset[sort.key].localeCompare(b.dataset[sort.key]) * factor;
        });
        rows.forEach(function (r) { tbody.insertBefore(r, empty); });
        sortHeaders.forEach(function (th) {
            const btn = th.querySelector("[data-sort]");
            th.setAttribute("aria-sort", btn && btn.dataset.sort === sort.key ? sort.dir : "none");
        });
    }

    search.addEventListener("input", apply);
    type.addEventListener("change", apply);
    status.addEventListener("change", apply);

    table.querySelectorAll("[data-sort]").forEach(function (btn) {
        btn.addEventListener("click", function () {
            const key = btn.dataset.sort;
            sort = { key: key, dir: sort.key === key && sort.dir === "ascending" ? "descending" : "ascending" };
            applySort();
        });
    });
});
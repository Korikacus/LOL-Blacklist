// src/main.js
document.addEventListener('DOMContentLoaded', () => {
    const serverFilter = document.getElementById('serverFilter');
    const rateFilter = document.getElementById('rateFilter');
    const searchInput = document.getElementById('searchInput');
    const table = document.getElementById('listTable');
    const tbody = table.querySelector('tbody');

    function filterTable() {
        const server = serverFilter.value;
        const rate = rateFilter.value;
        const search = searchInput.value.trim().toLowerCase();

        Array.from(tbody.rows).forEach(row => {
            const cells = row.cells;
            const serverText = cells[2].textContent;
            const rateText = cells[5].textContent;
            const rowText = row.textContent.toLowerCase();

            let show = true;
            if (server && serverText !== server) show = false;
            if (rate && rateText !== rate) show = false;
            if (search && !rowText.includes(search)) show = false;

            row.style.display = show ? '' : 'none';
        });
    }

    serverFilter.addEventListener('change', filterTable);
    rateFilter.addEventListener('change', filterTable);
    searchInput.addEventListener('input', filterTable);
});
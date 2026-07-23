document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("filterForm");
    const pipelineData = document.getElementById("pipelineData");

    const searchBtn = document.getElementById("searchBtn");
    const clearBtn = document.getElementById("clearBtn");

    const staffSelect = document.getElementById("staffSelect");
    const searchInput = document.getElementById("searchInput");

    if (!form || !pipelineData) return;

    function updateExportUrl() {
        const exportBtn = document.getElementById("exportBtn");
        if (!exportBtn) return;

        const baseUrl = exportBtn.dataset.url;
        const params = new URLSearchParams({
            search: searchInput.value,
            assigned_to: staffSelect.value
        });

        exportBtn.href = `${baseUrl}?${params.toString()}`;
    }

    async function loadData() {
        const formData = new FormData(form);
        const params = new URLSearchParams(formData);

        try {
            const response = await fetch(`?${params.toString()}`, {
                headers: { "X-Requested-With": "XMLHttpRequest" }
            });

            const html = await response.text();
            const parser = new DOMParser();
            const doc = parser.parseFromString(html, "text/html");
            const newData = doc.getElementById("pipelineData");

            if (newData) {
                pipelineData.innerHTML = newData.innerHTML;
                updateExportUrl();
            }

            history.replaceState(null, "", "?" + params.toString());

        } catch (error) {
            console.log("AJAX ERROR:", error);
        }
    }

    searchBtn.addEventListener("click", function (e) {
        e.preventDefault();
        updateExportUrl();
        loadData();
    });

    staffSelect.addEventListener("change", function () {
        updateExportUrl();
        loadData();
    });

    clearBtn.addEventListener("click", function (e) {
        e.preventDefault();
        searchInput.value = "";
        staffSelect.value = "";
        updateExportUrl();
        loadData();
        history.replaceState(null, "", window.location.pathname);
    });

    updateExportUrl();
});


// Pagination (AJAX) - handles next/prev/number links
document.addEventListener("click", function (e) {
    const link = e.target.closest(".ajax-page");
    if (!link) return;

    e.preventDefault();

    fetch(link.href, {
        headers: {
            "X-Requested-With": "XMLHttpRequest"
        }
    })
    .then(res => res.text())
    .then(html => {
        const parser = new DOMParser();
        const doc = parser.parseFromString(html, "text/html");

        document.getElementById("pipelineData").innerHTML =
            doc.getElementById("pipelineData").innerHTML;

        history.replaceState(null, "", link.href);

        
        bindPageSizeSelect();
    });
});

// Page size (AJAX)
function bindPageSizeSelect() {
    const select = document.getElementById("pageSizeSelect");
    if (!select) return;

    select.addEventListener("change", function () {
        const pageSize = this.value;
        const url = new URL(window.location.href);
        url.searchParams.set("page_size", pageSize);
        url.searchParams.set("page", "1"); 

        fetch(url.toString(), {
            headers: { "X-Requested-With": "XMLHttpRequest" }
        })
        .then(res => res.text())
        .then(html => {
            const parser = new DOMParser();
            const doc = parser.parseFromString(html, "text/html");

            document.getElementById("pipelineData").innerHTML =
                doc.getElementById("pipelineData").innerHTML;

            history.replaceState(null, "", url.toString());

            
            bindPageSizeSelect();
        });
    });
}


document.addEventListener("DOMContentLoaded", bindPageSizeSelect);
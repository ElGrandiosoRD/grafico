let chart;
let chartTypeIndex = 0;
const chartTypes = ["bar", "line", "pie", "doughnut", "radar"];

function loadData(file, tabElement) {
    document.querySelectorAll(".tab").forEach(t => t.classList.remove("active"));
    tabElement.classList.add("active");

    fetch(file)
        .then(res => res.json())
        .then(data => renderChart(data))
        .catch(err => console.error("Error cargando JSON:", err));
}

function renderChart(data) {
    const ctx = document.getElementById("myChart").getContext("2d");

    if (chart) chart.destroy();

    chart = new Chart(ctx, {
        type: chartTypes[chartTypeIndex],
        data: {
            labels: data.labels,
            datasets: data.datasets.map((ds, index) => ({
                label: ds.label,
                data: ds.data,
                borderWidth: 2
            }))
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
        }
    });
}

function changeChartType() {
    chartTypeIndex = (chartTypeIndex + 1) % chartTypes.length;
    document.getElementById("changeTypeBtn").innerText =
        "Cambiar tipo de gráfico (" + chartTypes[chartTypeIndex] + ")";

    const activeTab = document.querySelector(".tab.active");
    loadData(activeTab.innerText.toLowerCase() + ".json", activeTab);
}

// Cargar la primera pestaña
loadData("ventas.json", document.querySelector(".tab.active"));
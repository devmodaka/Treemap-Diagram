const chart = document.getElementById("chart");
const width = 928;
const height = 924;

d3.json("https://cdn.freecodecamp.org/testable-projects-fcc/data/tree_map/video-game-sales-data.json")
    .then(data => {
        const hierarchy = d3.hierarchy(data)
            .sum(d => d.value)
            .sort((a, b) => b.value - a.value);

        const root = d3.treemap()
            .size([width, height])
            .paddingInner(1)(hierarchy);

        const color = d3.scaleOrdinal(d3.schemeObservable10);

        // Tooltip
        const tooltip = d3.select("body")
            .append("div")
            .attr("id", "tooltip")
            .style("position", "absolute")
            .style("visibility", "hidden")
            .style("background", "#fff")
            .style("padding", "5px")
            .style("border", "1px solid #000")
            .style("border-radius", "5px");

        const svg = d3.select("#chart")
            .append("svg")
            .attr("width", width)
            .attr("height", height)
            .attr("viewBox", [0, 0, width, height])
            .style("max-width", "100%")
            .style("height", "auto");

        const cell = svg.selectAll("g")
            .data(root.leaves())
            .join("g")
            .attr("transform", d => `translate(${d.x0},${d.y0})`);

        cell.append("rect")
            .attr("class", "tile")
            .attr("fill", d => color(d.data.category))
            .attr("width", d => d.x1 - d.x0)
            .attr("height", d => d.y1 - d.y0)
            .attr("data-name", d => d.data.name)
            .attr("data-category", d => d.data.category)
            .attr("data-value", d => d.data.value)
            .on("mouseover", function (event, d) {
                tooltip.style("visibility", "visible")
                    .attr("data-value", d.data.value)
                    .html(`
            <strong>${d.data.name}</strong><br>
            Category: ${d.data.category}<br>
            Value: ${d.data.value}
          `);
            })
            .on("mousemove", function (event) {
                tooltip.style("top", (event.pageY + 10) + "px")
                    .style("left", (event.pageX + 10) + "px");
            })
            .on("mouseout", function () {
                tooltip.style("visibility", "hidden");
            });

        cell.append("text")
            .selectAll("tspan")
            .data(d => d.data.name.split(/(?=[A-Z][^A-Z])/g))
            .join("tspan")
            .attr("x", 4)
            .attr("y", (d, i) => 12 + i * 10)
            .text(d => d)
            .attr("font-size", "10px")
            .attr("fill", "black");

        // Legend
        const categories = [...new Set(root.leaves().map(d => d.data.category))];

        const legend = d3.select("#chart")
            .append("svg")
            .attr("id", "legend")
            .attr("width", 500)
            .attr("height", categories.length * 20);

        legend.selectAll("rect")
            .data(categories)
            .join("rect")
            .attr("class", "legend-item")
            .attr("x", 10)
            .attr("y", (d, i) => i * 20)
            .attr("width", 15)
            .attr("height", 15)
            .attr("fill", d => color(d));

        legend.selectAll("text")
            .data(categories)
            .join("text")
            .attr("x", 30)
            .attr("y", (d, i) => i * 20 + 12)
            .text(d => d)
            .attr("font-size", "12px")
            .attr("fill", "#000");
    });
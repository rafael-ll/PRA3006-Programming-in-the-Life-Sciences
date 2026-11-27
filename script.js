// Load the SPARQL query from the separate file
fetch("query.rq")
    .then(response => response.text())
    .then(query => {

        // Create the Wikidata URL
        let url = "https://query.wikidata.org/sparql?query="
            + encodeURIComponent(query) + "&format=json";

        // Request results from Wikidata
        return fetch(url);
    })
    .then(response => response.json())
    .then(data => {

        // Access the results
        let results = data.results.bindings;

         // Check the retrieved data in the console
        console.log("Gene-process relationships:", results.length);

        // Create arrays for nodes and links
        let nodes = [];
        let links = [];

        // Convert gene-process relationships into network data
        for (let item of results) {
            let gene = item.geneLabel.value;
            let process = item.processLabel.value;

            // Add each gene only once
            if (!nodes.some(node => node.id === "gene:" + item.gene.value)) {
                nodes.push({
                    id: "gene:" + item.gene.value,
                    name: gene,
                    type: "gene"
                });
            }

            // Add each biological process only once
            if (!nodes.some(node => node.id === "process:" + item.process.value)) {
                nodes.push({
                    id: "process:" + item.process.value,
                    name: process,
                    type: "process"
                });
            }

            // Connect the gene to its biological process
            links.push({
                source: "gene:" + item.gene.value,
                target: "process:" + item.process.value
            });
        }

        // Count connections for each node
        for (let n of nodes) {
            n.degree = links.filter(link =>
                link.source === n.id || link.target === n.id
            ).length;
        }

        // Find the 10 most connected genes (hub nodes)
        let topGenes = nodes
            .filter(n => n.type === "gene")
            .sort((a, b) => b.degree - a.degree)
            .slice(0, 10);

        // Find the most connected biological processes
        let topProcesses = nodes
            .filter(n => n.type === "process")
            .sort((a, b) => b.degree - a.degree)
            .slice(0, 10);

        console.log("Top 10 gene hubs:");
        console.table(topGenes.map(n => ({
            Gene: n.name,
            Connections: n.degree
        })));

        console.log("Top 10 gene hubs:");
        for (let n of topGenes) {
            console.log(n.name + ": " + n.degree);
        }

        console.log("Top 10 biological process hubs:");
        for (let n of topProcesses) {
            console.log(n.name + ": " + n.degree);
        }

        
        // Display network information in the console
        console.log("Total nodes:", nodes.length);
        console.log("Total links:", links.length);

        // Set visualization dimensions
        let width = 1000;
        let height = 750;

        

      // Force-directed network based on the D3 force simulation API
// Reference: https://d3js.org/d3-force
// Example: https://observablehq.com/@d3/force-directed-graph

// Create the force simulation
const simulation = d3.forceSimulation(nodes)
    .force("link", d3.forceLink(links)
        .id(d => d.id)
        .distance(80))
    .force("charge", d3.forceManyBody().strength(-100))
    .force("center", d3.forceCenter(width / 2, height / 2))
    .on("tick", ticked);

// Create the SVG container
const svg = d3.select("#network")
    .append("svg")
    .attr("viewBox", [0, 0, width, height])
    .attr("width", "100%")
    .style("height", "auto");

// Add links
const link = svg.append("g")
    .attr("stroke", "#999")
    .attr("stroke-opacity", 0.5)
    .selectAll("line")
    .data(links)
    .join("line");

// Add nodes
const node = svg.append("g")
    .selectAll("circle")
    .data(nodes)
    .join("circle")
    .attr("r", d => 2 + d.degree * 0.6)
    .attr("fill", d => d.type === "gene" ? "steelblue" : "orange");

// Add node labels
node.append("title")
    .text(d => d.name);

// Update positions at every simulation tick
function ticked() {

    // Keep nodes inside the SVG
    for (let d of nodes) {
        d.x = Math.max(20, Math.min(width - 20, d.x));
        d.y = Math.max(20, Math.min(height - 20, d.y));
    }

    link
        .attr("x1", d => d.source.x)
        .attr("y1", d => d.source.y)
        .attr("x2", d => d.target.x)
        .attr("y2", d => d.target.y);

    node
        .attr("cx", d => d.x)
        .attr("cy", d => d.y);
}

});

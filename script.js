//         LOADING THE SPARQL QUERY
fetch("query.rq")
    .then(function (response) {
        return response.text();
    })
    .then(function (query) {

        let url = "https://query.wikidata.org/sparql?query="
            + encodeURIComponent(query) + "&format=json";

        return fetch(url);
    })
    .then(function (response) {
        return response.json();
    })
    .then(function (data) {

        // Saving the results
        let results = data.results.bindings;

        // Check the retrieved data in the console
        console.log("Gene-process relationships:", results.length);


// _____________________________________________________________
        //    CREATING NODES AND LINKS
        
        // Create arrays for nodes and links
        let nodes = [];
        let links = [];

        // Convert gene-process relationships into network data
        for (let item of results) {

            let gene = item.geneLabel.value;
            let process = item.processLabel.value;

            let geneID = "gene:" + item.gene.value;
            let processID = "process:" + item.process.value;

            let geneExists = false;
            let processExists = false;

                    // Checking whether the nodes already exist
            for (let node of nodes) {

                if (node.id === geneID) {
                    geneExists = true;
                }

                if (node.id === processID) {
                    processExists = true;
                }
            }

                    // Pushing each gene into the  nodes
            if (geneExists === false) {
                nodes.push({
                    id: geneID,
                    name: gene,
                    type: "gene"
                });
            }

                    // Pushing each process into the nodes
            if (processExists === false) {
                nodes.push({
                    id: processID,
                    name: process,
                    type: "process"
                });
            }

            // Connecting the gene to its biological process
                  //     "source" and "target" were set by the reference
            links.push({
                source: geneID,
                target: processID
            });
        }

//___________________________________________________________
                // CALCULATING NODE DEGREE
        for (let node of nodes) {

            let count = 0;

            for (let link of links) {

                if (link.source === node.id || link.target === node.id) {
                    count = count + 1;
                }
            }
            // Node degree property
            node.degree = count;
        }


//______________________________________________________
        //       SEPARATING GENES AND PROCESSES FOR HUBS
        
        // Create separate arrays
        let genes = [];
        let processes = [];

        // Separate genes and biological processes
        for (let node of nodes) {

            if (node.type === "gene") {
                genes.push(node);
            }

            if (node.type === "process") {
                processes.push(node);
            }
        }

//__________________________________________________________________
        // SORTING AND IDENTIFYING HUBS
        
        // Sort genes from highest to lowest degree
        genes.sort(function (geneA, geneB) {
            return geneB.degree - geneA.degree;
        });

        // Sort processes from highest to lowest degree
        processes.sort(function (processA, processB) {
            return processB.degree - processA.degree;
        });

        // Select the first 10 Hubs
        let topGenes = genes.slice(0, 10);
        let topProcesses = processes.slice(0, 10);

        // Create a table for genes
        let geneTable = [];

        for (let gene of topGenes) {
            geneTable.push({
                Gene: gene.name,
                Connections: gene.degree
            });
        }

        // Create a table for biological processes
        let processTable = [];

        for (let process of topProcesses) {
            processTable.push({
                Process: process.name,
                Connections: process.degree
            });
        }

        // Display both tables
        console.log("Top 10 gene hubs:");
        console.table(geneTable);

        console.log("Top 10 biological process hubs:");
        console.table(processTable);


        // Display gene hubs in HTML (Addition for extra assignment)
        let geneHTML = document.getElementById("geneTable");

        for (let gene of geneTable) {

            let row = geneHTML.insertRow();

            row.insertCell().textContent = gene.Gene;
            row.insertCell().textContent = gene.Connections;
        }

        // Display biological process hubs in HTML (Addition for extra assignment)
        let processHTML = document.getElementById("processTable");

        for (let process of processTable) {

            let row = processHTML.insertRow();

                row.insertCell().textContent = process.Process;
                row.insertCell().textContent = process.Connections;
    }


        // Display network information in the console
        console.log("Total nodes:", nodes.length);
        console.log("Total links:", links.length);


//_______________________________________________________

        //           D3 VISUALIZATION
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
                .distance(80)) //  Link force - distance between  linked nodes
            .force("charge", d3.forceManyBody().strength(-100)) //repulsive force between nodes
            .force("center", d3.forceCenter(width / 2, height / 2)) // Center force: pulls the network toward the center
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
            .attr("r", d => 2 + d.degree * 0.6) //radius of node based on degree
            .attr("fill", d => d.type === "gene" ? "steelblue" : "orange"); //source:target colour

        // Add node labels
        node.append("title")
            .text(d => d.name);

        // Update positions at every simulation tick
        function ticked() {

            // Keep nodes inside the SVG
            for (let d of nodes) {
                d.x = Math.max(20, Math.min(width - 20, d.x));  //20 units inside each svg edge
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

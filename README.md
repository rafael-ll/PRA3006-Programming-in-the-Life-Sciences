# How are genes associated with Type 1 Diabetes connected in their biological functions?
https://rafael-ll.github.io/PRA3006-Programming-in-the-Life-Sciences/ 
Some genes are associated with an increased risk of T1D. Assessing these genes by their biological functions may reveal functional relationship and help characterize the disease phenotype.

 # Data retrieval

Wikidata is used as the SPARQL endpoint for biological information. The query uses properties P2293 (genetic association), P688 (encodes), and P682 (biological process).

The HTML page uses JavaScript to retrieve the results of the SPARQL query. The query returns genes with their respective biological processes, with the requirement that every biological process is linked to at least two T1D-associated genes. A total of 265 gene–process relationships were retrieved.

# Network analysis

JavaScript is used to organize the results into nodes and links and calculate the degree of each node. The ten most connected genes and biological processes are identified based on their degree and displayed in the browser console.

# D3 visualization

The results are visualized using a force-directed network graph implemented with D3.js.

- Blue nodes represent T1D-associated genes.
- Orange nodes represent biological processes.
- Links represent relationships between genes and biological processes.
- Node size increases with node degree, allowing hub nodes to be visually identified.
- #### Hovering over a node displays its name.

The visualization follows the standard D3 force-directed graph approach and was adapted with AI assistance to distinguish between genes and biological processes, adjust node size according to degree, and keep nodes within the visualization boundaries.

The network allows us to explore shared biological functions among T1D-associated genes and identify highly connected genes and biological processes. However, further biological investigation is required to determine the significance of these relationships.

# References

Wikidata SPARQL Query Service

Data retrieval

Wikidata is used as the SPARQL endpoint for biological information. The query uses properties P2293 (genetic association), P688 (encodes), and P682 (biological process).

The HTML page uses JavaScript to retrieve the results of the SPARQL query. The query returns genes with their respective biological processes, with the requirement that every biological process is linked to at least two T1D-associated genes. A total of 265 gene–process relationships were retrieved.

Network analysis

JavaScript is used to organize the results into nodes and links and calculate the degree of each node. The ten most connected genes and biological processes are identified based on their degree and displayed in the browser console.

D3 visualization

The results are visualized using a force-directed network graph implemented with D3.js.

Blue nodes represent T1D-associated genes.

Orange nodes represent biological processes.

Links represent relationships between genes and biological processes.

Node size increases with node degree, allowing hub nodes to be visually identified.

Hovering over a node displays its name.

The visualization follows the standard D3 force-directed graph approach and was adapted with AI assistance to distinguish between genes and biological processes, adjust node size according to degree, and keep nodes within the visualization boundaries.

The network allows us to explore shared biological functions among T1D-associated genes and identify highly connected genes and biological processes. However, further biological investigation is required to determine the significance of these relationships.

##References
- https://observablehq.com/@d3/force-directed-graph
- https://d3js.org/d3-force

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
- ##### Hovering over a node displays its name.

The visualization follows the standard D3 force-directed graph approach and was adapted with AI assistance to distinguish between genes and biological processes, adjust node size according to degree, and keep nodes within the visualization boundaries.

The network allows us to explore shared biological functions among T1D-associated genes and identify highly connected genes and biological processes. However, further biological investigation is required to determine the significance of these relationships.

# Results and limitations

A total of 265 gene–biological process relationships were retrieved from Wikidata. The network allows us to identify biological processes shared among T1D-associated genes, as well as genes involved in multiple biological processes.

The relatively limited number of genes and biological processes may be explained by the availability of biological information in Wikidata and the filtering criteria of the SPARQL query. Only biological processes shared by at least two T1D-associated genes are included.

Among the most connected genes were ERBB4, IL2 and IL6, while regulation of transcription and signal transduction were among the most connected biological processes. These results may provide insight into shared molecular mechanisms associated with T1D.

However, a higher node degree does not necessarily indicate greater importance in disease development, as some genes may be more extensively studied and annotated than others. Further investigation is needed to determine the biological significance of these relationships.


## References
- https://observablehq.com/@d3/force-directed-graph
- https://d3js.org/d3-force

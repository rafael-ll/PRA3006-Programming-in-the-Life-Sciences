async function loadQuery() {
  let response = await fetch("query.rq")
  let query = await response.text()

console.log(query);
}

loadQuery();

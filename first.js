async function fetchResults() {
  const url = "http://localhost:3000/login";
  const results = await fetch(url, {
    method: "POST",
    headers: {
      "content-type": "application/json",
    },
    body: JSON.stringify({
      username: "arisgh7",
    }),
  });

  const data = await results.json();
  console.log("data", data);
  console.log("resp: ", results);
}

fetchResults();

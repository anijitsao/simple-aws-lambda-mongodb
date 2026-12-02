import data from "./openapi.json" with { type: "json" };

// Escape '<' so a closing script tag inside the spec cannot break the HTML parser
const safeSpecJson = JSON.stringify(data).replace(/</g, "\\u003c");

const htmlBody = `
  <!doctype html>
  <html lang="en">
    <head>
      <meta charset="utf-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>⚡</text></svg>" />
      <title>${data.info.title} - Scalar Docs</title>
    </head>
    <body>
      <div id="app"></div>
      <script src="https://cdn.jsdelivr.net/npm/@scalar/api-reference"></script>
      <script>
        Scalar.createApiReference("#app", {
          content: ${safeSpecJson}
        });
      </script>
    </body>
  </html>
  `;


export async function handler(event) {
  return {
    headers: {
      "content-type": "text/html",
    },
    body: htmlBody,
    statusCode: 200,
  };
}

import data from "./openapi.json" with { type: "json" };

// Escape '<' so a closing script tag inside the spec cannot break the HTML parser
const safeSpecJson = JSON.stringify(data).replace(/</g, "\\u003c");

const htmlBody = `
  <!doctype html>
  <html lang="en">
    <head>
      <meta charset="utf-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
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

console.log("terminal :", process.env.TERMINAL);

export async function handler(event) {
  return {
    headers: {
      "content-type": "text/html",
    },
    body: htmlBody,
    statusCode: 200,
  };
}

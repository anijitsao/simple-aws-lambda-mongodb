import z from "zod";
import { createDocument } from "zod-openapi";
import fs from "node:fs";

const jobId = z.string().meta({
  description: "A unique identifier for a job",
  example: "12345",
  id: "jobId",
});

const title = z.string().meta({
  description: "Job title",
  example: "My job",
});

const document = createDocument({
  openapi: "3.1.0",
  info: {
    title: "My API",
    version: "1.0.0",
  },
  paths: {
    "/jobs/{jobId}": {
      put: {
        requestParams: { path: z.object({ jobId }) },
        requestBody: {
          content: {
            "application/json": { schema: z.object({ title }) },
          },
        },
        responses: {
          200: {
            description: "200 OK",
            content: {
              "application/json": { schema: z.object({ jobId, title }) },
            },
          },
        },
      },
    },
    "/login": {
      post: {
        requestParams: { path: z.object({ jobId }) },
        requestBody: {
          content: {
            "application/json": { schema: z.object({ title }) },
          },
        },
        responses: {
          200: {
            description: "200 OK",
            content: {
              "application/json": { schema: z.object({ jobId, title }) },
            },
          },
        },
      },
    },
  },
});

console.log("document", document);

fs.writeFileSync(
  "./sample.json",
  JSON.stringify(document, null, "\t"),
  "utf-8",
);

import fs from "node:fs";
import z from "zod";
import { createDocument } from "zod-openapi";

import {
  loginFailedSchema,
  loginReqSchema,
  loginResSchema,
} from "../../schemas/login.schema.js";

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
    title: "User Sticker API",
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
        requestBody: {
          content: {
            "application/json": { schema: loginReqSchema },
          },
        },
        responses: {
          200: {
            description: "200 OK",
            content: {
              "application/json": { schema: loginResSchema },
            },
          },
          400: {
            description: "400 Bad Request",
            content: {
              "application/json": { schema: loginFailedSchema },
            },
          },
        },
      },
    },
  },
});

// console.log("document", document);

export function generateSpecJSON() {
  try {
    fs.writeFileSync(
      "./src/services/docs/sample.json",
      JSON.stringify(document, null, "\t"),
      "utf-8",
    );
    console.log("API Spec JSON is generated successfully");
  } catch (err) {
    console.log("Unable to generate API Spec JSON", err);
  }
}

// initial call to the function
generateSpecJSON();

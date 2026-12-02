import fs from "node:fs";
import z from "zod";
import { createDocument } from "zod-openapi";

import {
  loginFailedSchema,
  loginReqSchema,
  loginResSchema,
} from "../../schemas/login.schema.js";
import {
  createUserReqSchema,
  createUserResSchema,
  deleteUserReqSchema,
  deleteUserResSchema,
  ForbiddenRespSchema,
  getUsersFailedSchema,
  getUsersResSchema,
  updateUserReqSchema,
  updateUserResSchema,
} from "../../schemas/user.schema.js";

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
    version: "1.1.0",
  },
  components: {
    securitySchemes: {
      bearerAuth: {
        type: "http",
        scheme: "bearer",
        bearerFormat: "JWT", // Optional hint for token format
      },
    },
  },
  paths: {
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
    "/getallusers": {
      get: {
        // Require the bearerAuth scheme for this endpoint
        security: [{ bearerAuth: [] }],
        responses: {
          200: {
            description: "200 OK",
            content: {
              "application/json": { schema: getUsersResSchema },
            },
          },
          400: {
            description: "400 Bad Request",
            content: {
              "application/json": { schema: getUsersFailedSchema },
            },
          },
          403: {
            description: "403 Forbidden",
            content: {
              "application/json": { schema: ForbiddenRespSchema },
            },
          },
        },
      },
    },
    "/adduser": {
      post: {
        // Require the bearerAuth scheme for this endpoint
        security: [{ bearerAuth: [] }],
        requestBody: {
          content: {
            "application/json": { schema: createUserReqSchema },
          },
        },
        responses: {
          200: {
            description: "200 OK",
            content: {
              "application/json": { schema: createUserResSchema },
            },
          },
          400: {
            description: "400 Bad Request",
            content: {
              "application/json": { schema: getUsersFailedSchema },
            },
          },
          403: {
            description: "403 Forbidden",
            content: {
              "application/json": { schema: ForbiddenRespSchema },
            },
          },
        },
      },
    },
    "/deleteuser": {
      delete: {
        security: [{ bearerAuth: [] }],
        requestParams: {
          query: deleteUserReqSchema,
        },
        responses: {
          200: {
            description: "200 OK",
            content: {
              "application/json": { schema: deleteUserResSchema },
            },
          },
          400: {
            description: "400 Bad Request",
            content: {
              "application/json": { schema: getUsersFailedSchema },
            },
          },
          403: {
            description: "403 Forbidden",
            content: {
              "application/json": { schema: ForbiddenRespSchema },
            },
          },
        },
      },
    },
    "/updateuser": {
      put: {
        security: [{ bearerAuth: [] }],

        requestBody: {
          content: {
            "application/json": { schema: updateUserReqSchema },
          },
        },
        responses: {
          200: {
            description: "200 OK",
            content: {
              "application/json": { schema: updateUserResSchema },
            },
          },
          400: {
            description: "400 Bad Request",
            content: {
              "application/json": { schema: getUsersFailedSchema },
            },
          },
          403: {
            description: "403 Forbidden",
            content: {
              "application/json": { schema: ForbiddenRespSchema },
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
      "./src/services/docs/openapi.json",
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

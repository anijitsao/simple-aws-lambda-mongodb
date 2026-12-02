import { userInfo } from "node:os";
import z from "zod";

export const loginReqSchema = z.object({
  username: z.string().meta({
    description: "A unique identifier for an user",
    example: "arisgh7",
  }),
});

export const loginResSchema = z.object({
  data: z.object({
    message: z.string().meta({
      description: "A Success message",
      example: "login successful",
    }),
    userInfo: z.object({
      username: z.string().meta({
        description: "A unique identifier for an user",
        example: "arisgh7",
      }),
      name: z.string().meta({
        description: "Full name of an user",
        example: "Arijit Singh",
      }),
    }),
    token: z.string().meta({
      description: "JWT token generated from Server",
      example: "ejaongli344lj4kk",
    }),
  }),
});

export const loginFailedSchema = z.object({
  error: z.object({
    message: z.string().meta({
      description: "A failure message",
      example: "User is not present",
    }),
  }),
});

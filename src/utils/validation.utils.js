import { parse } from "zod";

export function validateSchema(schema, payload) {
  return schema.parse(payload);
}

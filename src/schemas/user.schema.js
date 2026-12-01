import z from "zod";

const createUserReqSchema = z.object({
  name: z.string(),
  designation: z.string()
})

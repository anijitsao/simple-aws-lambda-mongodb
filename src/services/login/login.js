// local dependencies
import { createToken } from "../../utils/jwt.utils.js";
import { sendResponse } from "../../utils/response.utils.js";
import { findUserFromDb } from "../shared/login.db.service.js";
import { validateSchema } from "../../utils/validation.utils.js";
import { loginReqSchema } from "../../schemas/login.schema.js";

export async function loginHandler(event) {
  const payload = event.body && JSON.parse(event.body);
  try {
    validateSchema(loginReqSchema, payload);

    // if payload contains a valid username
    const userInfo = await findUserFromDb(payload);

    if (!userInfo || !userInfo.username) {
      return sendResponse(process.env.ERROR_CODE, {
        error: { message: userInfo?.error || "User is not present" },
      });
    }

    // create token if a valid user found
    const token = createToken(payload);

    // send the  response
    const res = { data: { msg: "login successful", userInfo, token } };
    return sendResponse(process.env.SUCCESS_CODE, res);
  } catch (error) {
    return sendResponse(process.env.ERROR_CODE, { error: error });
  }
}

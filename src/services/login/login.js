// local dependencies
import { createToken } from "../../utils/jwt.utils.js";
import { sendResponse } from "../../utils/response.utils.js";
import { findUserFromDb } from "../shared/login.db.service.js";

export async function loginHandler(event) {
  const payload = event.body && JSON.parse(event.body);
  try {
    // if payload is not present
    if (!payload || !payload.username) {
      return sendResponse(process.env.ERROR_FORBIDDEN_CODE, {
        message: "No payload found",
      });
    }

    // if payload contains a valid username
    const userInfo = await findUserFromDb(payload);

    if (!userInfo || !userInfo.username) {
      return sendResponse(process.env.ERROR_CODE, {
        message: userInfo?.error || "User is not present",
      });
    }

    // create token if a valid user found
    const token = createToken(payload);

    // send the  response
    const res = { msg: "login successful", userInfo };
    return sendResponse(process.env.SUCCESS_CODE, res, token);
  } catch (error) {
    return sendResponse(process.env.ERROR_CODE, { error: error.toString() });
  }
}

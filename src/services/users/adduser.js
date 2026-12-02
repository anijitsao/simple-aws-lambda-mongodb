// local dependencies
import { addUserToDB } from "../shared/user.db.service.js";

import {
  sendResponse,
  sendForbiddenResponse,
} from "../../utils/response.utils.js";

import { verifyToken } from "../../utils/jwt.utils.js";
import { validateSchema } from "../../utils/validation.utils.js";
import { createUserReqSchema } from "../../schemas/user.schema.js";

const addUserHandler = async (event) => {
  try {
    const verified = verifyToken(event);
    if (!verified) {
      return sendForbiddenResponse();
    }
    const reqBody = event?.body && JSON.parse(event.body);

    // if the request body contains nothing
    validateSchema(createUserReqSchema, reqBody);
    return addUserToDB(reqBody);
  } catch (err) {
    return sendResponse(process.env.ERROR_CODE, { error: err });
  }
};

export { addUserHandler };

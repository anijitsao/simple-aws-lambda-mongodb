// local dependencies
import { updateUserToDB } from "../shared/user.db.service.js";

import {
  sendResponse,
  sendForbiddenResponse,
} from "../../utils/response.utils.js";

import { verifyToken } from "../../utils/jwt.utils.js";
import { validateSchema } from "../../utils/validation.utils.js";
import { updateUserReqSchema } from "../../schemas/user.schema.js";

const updateUserHandler = async (event) => {
  try {
    const verified = verifyToken(event);
    if (!verified) {
      return sendForbiddenResponse();
    }
    const reqBody = event.body && JSON.parse(event.body);
    const { updateId, updateDoc } = reqBody;

    validateSchema(updateUserReqSchema, reqBody);
    return updateUserToDB(updateId, updateDoc);
  } catch (err) {
    return sendResponse(process.env.ERROR_CODE, { error: err });
  }
};

export { updateUserHandler };

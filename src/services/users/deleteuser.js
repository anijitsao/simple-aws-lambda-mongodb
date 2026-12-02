// local dependencies
import { deleteUserFromDB } from "../shared/user.db.service.js";

import {
  sendResponse,
  sendForbiddenResponse,
} from "../../utils/response.utils.js";

import { verifyToken } from "../../utils/jwt.utils.js";
import { validateSchema } from "../../utils/validation.utils.js";
import { deleteUserReqSchema } from "../../schemas/user.schema.js";

const deleteUserHandler = async (event) => {
  try {
    const verified = verifyToken(event);
    if (!verified) {
      return sendForbiddenResponse();
    }
    // extracting the recordId from query string
    validateSchema(deleteUserReqSchema, event.queryStringParameters);
    return deleteUserFromDB(event.queryStringParameters.recordId);
  } catch (err) {
    return sendResponse(process.env.ERROR_CODE, { error: err });
  }
};

export { deleteUserHandler };

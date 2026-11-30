// local dependencies
import {
  getAllUsers,
  addUserToDB,
  deleteUserFromDB,
  updateUserToDB,
} from "../shared/user.db.service.js";

import {
  sendResponse,
  sendForbiddenResponse,
} from "../../utils/response.utils.js";

import { verifyToken } from "../../utils/jwt.utils.js";

const updateUserHandler = async (event) => {
  const verified = verifyToken(event);
  if (!verified) {
    return sendForbiddenResponse();
  }
  const reqBody = event.body && JSON.parse(event.body);
  const { updateId, updateDoc } = reqBody;

  // if update parameters are missing
  if (!updateId || !updateDoc || Object.keys(updateDoc).length === 0) {
    return sendResponse(process.env.ERROR_CODE, {
      message: "Update parameters can not be blank",
    });
  }
  return updateUserToDB(updateId, updateDoc);
};

export { updateUserHandler };

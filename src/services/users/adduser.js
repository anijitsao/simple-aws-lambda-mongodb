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


const addUserHandler = async (event) => {
  const verified = verifyToken(event);
  if (!verified) {
    return sendForbiddenResponse();
  }
  const reqBody = event?.body && JSON.parse(event.body);

  // if the request body contains nothing
  if (!reqBody || Object.keys(reqBody).length === 0) {
    return sendResponse(process.env.ERROR_CODE, {
      message: "Fields can not be blank",
    });
  }
  return addUserToDB(reqBody);
};

export { addUserHandler };

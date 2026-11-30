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


const deleteUserHandler = async (event) => {
  const verified = verifyToken(event);
  if (!verified) {
    return sendForbiddenResponse();
  }
  // extracting the recordId from query string
  const recordId = event?.queryStringParameters?.recordId;

  // if the delete parameters are not present
  if (!recordId) {
    return sendResponse(process.env.ERROR_CODE, {
      message: "Delete parameters can not be blank",
    });
  }
  return deleteUserFromDB(recordId);
};

export { deleteUserHandler };

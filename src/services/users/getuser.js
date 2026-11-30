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

const getAllUsersHandler = async (event) => {
  const verified = verifyToken(event);
  if (!verified) {
    return sendForbiddenResponse();
  }
  return getAllUsers();
};

export { getAllUsersHandler };

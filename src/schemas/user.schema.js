import z from "zod";

const createUserReqSchema = z.object({
  name: z.string().meta({
    description: "Full Name of the user",
    example: "John Doe",
  }),
  designation: z.string().meta({
    description: "Designation of the user",
    example: "Singer",
  }),
});

const createUserResSchema = z.object({
  data: z.object({
    _id: z.string().meta({
      description: "ID of the user created",
      example: "6b10187d489d4da155408ac3",
    }),
    name: z.string().meta({
      description: "Full Name of the user",
      example: "John Doe",
    }),
    designation: z.string().meta({
      description: "Designation of the user",
      example: "Singer",
    }),
  }),
});

const getUsersResSchema = z.object({
  data: z.array(
    z.object({
      _id: z.string().meta({
        description: "Unique ID of the user",
        example: "z68493020e4ack",
      }),
      name: z.string().meta({
        description: "Full Name of the user",
        example: "John Doe",
      }),
      designation: z.string().meta({
        description: "Designation of the user",
        example: "Singer",
      }),
    }),
  ),
});

const getUsersFailedSchema = z.object({
  error: z.object({
    message: z.string().meta({
      description: "Error message description",
      example: "Unable to perform the operation",
    }),
    error: z.string().meta({
      description: "Error code",
      example: "DataBaseError",
    }),
  }),
});

const updateUserReqSchema = z.object({
  updateId: z.string().meta({
    description: "Id of the record to be updated",
    example: "aje76930nfkll",
  }),
  updateDoc: z.object({
    name: z.string().meta({
      description: "Full Name of the user",
      example: "Arijit Singh",
    }),
    designation: z.string().meta({
      description: "Designation of the user",
      example: "Singer",
    }),
    country: z.string().meta({
      description: "Living Country of the user",
      example: "India",
    }),
  }),
});

const updateUserResSchema = z.object({
  data: z.object({
    modifiedCount: z.number().meta({
      description: "Count of the records modified",
      example: 1,
    }),
  }),
});

const deleteUserReqSchema = z.object({
  recordId: z.string().trim(),
});

const deleteUserResSchema = z.object({
  data: z.object({
    deletedCount: z.number().meta({
      description: "Count of the records deleted",
      example: 1,
    }),
  }),
});

const ForbiddenRespSchema = z.object({
  error: z.object({
    message: z.string().meta({
      description: "Forbidden message",
      example: "Token Validation error",
    }),
  }),
});

export {
  createUserReqSchema,
  createUserResSchema,
  updateUserReqSchema,
  updateUserResSchema,
  deleteUserResSchema,
  deleteUserReqSchema,
  getUsersResSchema,
  getUsersFailedSchema,
  ForbiddenRespSchema,
};

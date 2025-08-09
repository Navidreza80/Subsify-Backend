import { Router } from "express";
import { getUserById, getUsers } from "../controllers/user.controller.js";
import authorize from "../middlewares/auth.middleware.js";
const userRouter = Router();

// Get / -> get all users
userRouter.get("/", getUsers);

// Get /:id -> get user by ID
userRouter.get("/:id", authorize, getUserById);

// Post / -> Create a user
userRouter.post("/", (req, res) => res.send({ title: "Create new user" }));

// Update /:id -> Update a user
userRouter.put("/:id", (req, res) => res.send({ title: "Update user by ID" }));

// Delete /:id -> Delete a user
userRouter.delete("/:id", (req, res) =>
  res.send({ title: "Delete user by ID" })
);

export default userRouter;

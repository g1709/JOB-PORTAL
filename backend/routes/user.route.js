import express from "express";
import isAuthenticated from "../middlewares/isAuthenticated.js";

const router = express.Router();

router.route("/register").post(register);

router.route("/register").post(login);

router.route("/register").post(isAuthenticated, updateProfile);

import { Router } from "express";
import multer from "multer";

import { AuthoriztionPerson } from "../middleware/authorization/authorization.person.middleware";
import { ValditionSubscriptMiddleware } from "../middleware/subscript/subscript.user.middleware";
import { ValditionDataVehcileForPerson } from "../middleware/valdition_data/valdition.data.addvehicle.person.middleware";
import { HandelImagToStore } from "../middleware/handel_image/handel.image.middleware";
const router = Router();
const upload = multer();

router.use(upload.any());

router.post(
  `/person`,
  AuthoriztionPerson,
  ValditionSubscriptMiddleware,
  ValditionDataVehcileForPerson,
  upload.single(`baseimage`),
  HandelImagToStore
);
router.post(`/viewer`);
router.post(`/seller`);

import { Router } from "express";
import multer from "multer";

import { AuthoriztionPerson } from "../middleware/authorization/authorization.person.middleware";
import { AuthoriztionViewer } from "../middleware/authorization/authorization.viewer.middleware";

import { ValditionSubscriptMiddleware } from "../middleware/subscript/subscript.user.middleware";
import { ValditionDataVehcileForPerson } from "../middleware/valdition_data/addvehicle/valdition.data.addvehicle.person.middleware";
import { ValditionDataVehcileForViewer } from "../middleware/valdition_data/addvehicle/valdition.data.addvehicle.viewer.middleware";

import { HandelImagToStore } from "../middleware/handel_image/handel.image.middleware";
import { HandelGroupofImages } from "../middleware/handel_image/handel.group.image.middleware";

import { AddVehicalPersonContollar } from "../controllar/add.vehcile/add.vehicle.person.controllar";
import { AddVehicalViewerContollar } from "../controllar/add.vehcile/add.vehicle.viewer.controllar";
const router = Router();
const upload = multer();

router.use(upload.any());

router.post(
  `/person`,
  AuthoriztionPerson,
  ValditionSubscriptMiddleware,
  ValditionDataVehcileForPerson,
  upload.single(`baseimage`),
  HandelImagToStore,
  HandelGroupofImages,
  AddVehicalPersonContollar
);
router.post(
  `/viewer`,
  AuthoriztionViewer,
  ValditionSubscriptMiddleware,
  ValditionDataVehcileForViewer,
  upload.single(`baseimage`),
  HandelImagToStore,
  HandelGroupofImages,
  AddVehicalViewerContollar
);

export default router;

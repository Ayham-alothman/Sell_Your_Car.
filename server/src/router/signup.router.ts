import { Router } from "express";
import multer from "multer";
const upload=multer();



import { ValditionDataSignupViewer } from "../middleware/valdition_data/signup/valdition.data.signup.viewer";
import { HandelImagToStore } from "../middleware/handel_image/handel.image.middleware";
import { AuthoriztionAdmin } from "../middleware/authorization/authorization.admin.middleware";
import { SignupViewerControllar } from "../controllar/signup/signup.controllar.viewer";

import { ValditionDataSignupPerson } from "../middleware/valdition_data/signup/valdition.data.signup.person";
import { SignupPersonControllar } from "../controllar/signup/signup.controllar.person";

const router=Router();

router.post(`/viewer`,AuthoriztionAdmin,upload.single(`imageviewer`),ValditionDataSignupViewer,HandelImagToStore,SignupViewerControllar);

router.post(`/person`,ValditionDataSignupPerson,SignupPersonControllar)

export default router;
import multer from "multer";
import { Router } from "express";

import { processActa } from "@/controllers/acta.controller";

const router = Router();

const upload = multer({
    dest: "src/uploads/"
});

router.post(
    "/process",
    upload.single("image"),
    processActa
);

export default router;
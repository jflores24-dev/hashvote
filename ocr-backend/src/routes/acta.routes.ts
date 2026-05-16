import multer from "multer";
import { Router } from "express";

import { processActa, getAllRecords } from "@/controllers/acta.controller";

const router = Router();

const upload = multer({
  dest: "src/uploads/",
});

router.get("/records", getAllRecords);
router.post("/process", upload.single("image"), processActa);

export default router;


import express from "express";
import urlController from "../controllers/url.controller.js";
import { createUrlSchema } from "../validators/url.validator.js";

const router = express.Router();

router.post("/", (req, res, next) => {
  const result = createUrlSchema.safeParse(req.body);

  if (!result.success) {
    return res.status(400).json({
      success: false,
      message: "Validation failed",
      errors: result.error.issues.map((issue) => ({
        field: issue.path.join("."),
        message: issue.message,
      })),
    });
  }

  req.body = result.data;
  next();
}, urlController.createUrl);

router.get("/", urlController.getAllUrls);

router.get(
  "/analytics/overview",
  urlController.getOverallAnalytics
);

router.get("/:code/stats", urlController.getUrlStats);

router.get("/:id", urlController.getUrlById);

router.delete("/:id", urlController.deleteUrl);

export default router;

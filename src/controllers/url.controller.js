
import mongoose from "mongoose";
import urlService from "../services/url.service.js";

const createUrl = async (req, res, next) => {
  try {
    const {
      originalUrl,
      customAlias,
      expiresAt,
    } = req.body;

    const url = await urlService.createShortUrl({
      originalUrl,
      customAlias,
      expiresAt,
    });

    const baseUrl = process.env.BASE_URL;

    res.status(201).json({
      success: true,
      message: "Short URL created successfully",
      data: {
        id: url._id,
        originalUrl: url.originalUrl,
        shortCode: url.shortCode,
        shortUrl: `${baseUrl}/${url.shortCode}`,
        clicks: url.clicks,
        expiresAt: url.expiresAt,
        createdAt: url.createdAt,
      },
    });
  } catch (error) {
    next(error);
  }
};

const redirectUrl = async (req, res, next) => {
  try {
    const { code } = req.params;

    const originalUrl = await urlService.redirectUrl(code);

    return res.redirect(302, originalUrl);
  } catch (error) {
    next(error);
  }
};

const getAllUrls = async (req, res, next) => {
  try {
    const page = Math.max(
      1,
      parseInt(req.query.page, 10) || 1
    );

    const limit = Math.min(
      100,
      Math.max(1, parseInt(req.query.limit, 10) || 10)
    );

    const search = req.query.search?.trim() || "";

    const result = await urlService.getAllUrls({
      page,
      limit,
      search,
    });

    res.status(200).json({
      success: true,
      message: "URLs retrieved successfully",
      data: result.urls,
      pagination: result.pagination,
    });
  } catch (error) {
    next(error);
  }
};

const getUrlById = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid URL ID",
      });
    }

    const url = await urlService.getUrlById(id);

    res.status(200).json({
      success: true,
      message: "URL retrieved successfully",
      data: url,
    });
  } catch (error) {
    next(error);
  }
};

const deleteUrl = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid URL ID",
      });
    }

    await urlService.deleteUrl(id);

    res.status(200).json({
      success: true,
      message: "URL deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};

const getUrlStats = async (req, res, next) => {
  try {
    const { code } = req.params;

    const stats = await urlService.getUrlStats(code);

    res.status(200).json({
      success: true,
      message: "URL statistics retrieved successfully",
      data: stats,
    });
  } catch (error) {
    next(error);
  }
};

const getOverallAnalytics = async (req, res, next) => {
  try {
    const analytics =
      await urlService.getOverallAnalytics();

    res.status(200).json({
      success: true,
      message: "Overall analytics retrieved successfully",
      data: analytics,
    });
  } catch (error) {
    next(error);
  }
};

export default {
  createUrl,
  redirectUrl,
  getAllUrls,
  getUrlById,
  deleteUrl,
  getUrlStats,
  getOverallAnalytics,
};

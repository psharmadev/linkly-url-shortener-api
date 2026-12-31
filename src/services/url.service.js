
import Url from "../models/url.model.js";
import generateShortCode from "../utils/generateShortCode.js";

const createShortUrl = async ({
  originalUrl,
  customAlias,
  expiresAt,
}) => {
  // Check custom alias availability
  if (customAlias) {
    const existingUrl = await Url.findOne({
      shortCode: customAlias,
    });

    if (existingUrl) {
      const error = new Error("Custom alias already exists");
      error.statusCode = 409;
      throw error;
    }
  }

  // Generate a unique short code
  let shortCode = customAlias;

  if (!shortCode) {
    let attempts = 0;

    while (attempts < 5) {
      shortCode = generateShortCode();

      const existingUrl = await Url.findOne({
        shortCode,
      });

      if (!existingUrl) break;

      attempts++;
    }

    if (attempts === 5) {
      throw new Error("Unable to generate unique short code");
    }
  }

  const url = await Url.create({
    originalUrl,
    shortCode,
    expiresAt: expiresAt || null,
  });

  return url;
};

const redirectUrl = async (shortCode) => {
  const url = await Url.findOne({
    shortCode,
  });

  if (!url) {
    const error = new Error("Short URL not found");
    error.statusCode = 404;
    throw error;
  }

  // Check URL expiration
  if (url.expiresAt && url.expiresAt <= new Date()) {
    const error = new Error("This short URL has expired");
    error.statusCode = 410;
    throw error;
  }

  // Increment clicks atomically
  const updatedUrl = await Url.findOneAndUpdate(
    {
      _id: url._id,
      $or: [
        { expiresAt: null },
        { expiresAt: { $gt: new Date() } },
      ],
    },
    {
      $inc: { clicks: 1 },
    },
    {
      new: true,
    }
  );

  if (!updatedUrl) {
    const error = new Error("This short URL has expired");
    error.statusCode = 410;
    throw error;
  }

  return updatedUrl.originalUrl;
};

const getAllUrls = async ({ page, limit, search }) => {
  const filter = {};

  if (search) {
    const escapedSearch = search.replace(
      /[.*+?^${}()|[\]\\]/g,
      "\\$&"
    );

    filter.shortCode = {
      $regex: escapedSearch,
      $options: "i",
    };
  }

  const skip = (page - 1) * limit;

  const [urls, total] = await Promise.all([
    Url.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .lean(),

    Url.countDocuments(filter),
  ]);

  return {
    urls,
    pagination: {
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    },
  };
};

const getUrlById = async (id) => {
  const url = await Url.findById(id).lean();

  if (!url) {
    const error = new Error("Short URL not found");
    error.statusCode = 404;
    throw error;
  }

  return url;
};

const deleteUrl = async (id) => {
  const url = await Url.findByIdAndDelete(id);

  if (!url) {
    const error = new Error("Short URL not found");
    error.statusCode = 404;
    throw error;
  }

  return url;
};

const getUrlStats = async (shortCode) => {
  const url = await Url.findOne({ shortCode }).lean();

  if (!url) {
    const error = new Error("Short URL not found");
    error.statusCode = 404;
    throw error;
  }

  const isExpired =
    url.expiresAt && url.expiresAt <= new Date();

  return {
    shortCode: url.shortCode,
    originalUrl: url.originalUrl,
    totalClicks: url.clicks,
    createdAt: url.createdAt,
    expiresAt: url.expiresAt,
    status: isExpired ? "expired" : "active",
  };
};

const getOverallAnalytics = async () => {
  const [totalUrls, clickStats, popularUrls] =
    await Promise.all([
      Url.countDocuments(),

      Url.aggregate([
        {
          $group: {
            _id: null,
            totalClicks: { $sum: "$clicks" },
            averageClicks: { $avg: "$clicks" },
          },
        },
      ]),

      Url.find()
        .sort({ clicks: -1 })
        .limit(5)
        .select("originalUrl shortCode clicks createdAt")
        .lean(),
    ]);

  const stats = clickStats[0] || {
    totalClicks: 0,
    averageClicks: 0,
  };

  return {
    totalUrls,
    totalClicks: stats.totalClicks,
    averageClicks: Number(
      stats.averageClicks.toFixed(2)
    ),
    popularUrls,
  };
};

export default {
  createShortUrl,
  redirectUrl,
  getAllUrls,
  getUrlById,
  deleteUrl,
  getUrlStats,
  getOverallAnalytics,
};

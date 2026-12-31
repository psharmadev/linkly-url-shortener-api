import request from "supertest";
import app from "../src/app.js";

describe("Linkly Health API", () => {
  test("should return API health status", async () => {
    const response = await request(app)
      .get("/api/health");

    expect(response.statusCode).toBe(200);

    expect(response.body.success).toBe(true);

    expect(response.body.message).toBe(
      "Linkly API is running"
    );
  });
});
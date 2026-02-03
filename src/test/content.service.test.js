import { createContent } from "../services/content.service.js";

describe("Content Service", () => {
  it("should throw error if text content is missing", async () => {
    await expect(
      createContent({ type: "text" })
    ).rejects.toThrow("Text content is required");
  });
});

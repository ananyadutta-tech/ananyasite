import { describe, expect, it } from "vitest";
import { contactSchema } from "@/lib/contact.schema";

const valid = { name: "Riya", email: "riya@example.com", subject: "Hello", message: "Hi Ananya" };

describe("contact form rules", () => {
  it("accepts a complete message", () => {
    expect(contactSchema.safeParse(valid).success).toBe(true);
  });
  it("rejects a missing name, subject or message and a bad email", () => {
    expect(contactSchema.safeParse({ ...valid, name: "  " }).success).toBe(false);
    expect(contactSchema.safeParse({ ...valid, subject: "" }).success).toBe(false);
    expect(contactSchema.safeParse({ ...valid, message: "" }).success).toBe(false);
    expect(contactSchema.safeParse({ ...valid, email: "not-an-email" }).success).toBe(false);
  });
});

import { describe, it, expect } from "vitest";
import { contactSchema } from "@/lib/validation";

describe("contactSchema", () => {
  it("accepts valid contact input", () => {
    const result = contactSchema.safeParse({
      name: "Jade Teja",
      email: "jade.teja@gmail.com",
      subject: "Full Stack Role",
      message: "Hello, we would like to discuss a software engineering role.",
      honeypot: "",
    });
    expect(result.success).toBe(true);
  });

  it("rejects invalid email and short message", () => {
    const result = contactSchema.safeParse({
      name: "J",
      email: "not-an-email",
      subject: "Hi",
      message: "Short",
    });
    expect(result.success).toBe(false);
  });
});

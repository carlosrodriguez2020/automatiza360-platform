import { describe, it, expect } from "vitest";
import { validateLead } from "./lead.js";

const valid = { name: "Laura Martínez", email: "laura@empresa.com" };

describe("validateLead", () => {
  describe("valid input", () => {
    it("accepts name and email only", () => {
      const result = validateLead(valid);
      expect(result.errors).toEqual({});
    });

    it("returns clean data with defaults applied", () => {
      const result = validateLead({ name: "  Laura  ", email: "  laura@empresa.com ", message: "  Hola " });
      expect(result.data).toEqual({
        name: "Laura",
        email: "laura@empresa.com",
        message: "Hola",
        subscribed: false,
      });
    });

    it("keeps subscribed when it is true", () => {
      expect(validateLead({ ...valid, subscribed: true }).data.subscribed).toBe(true);
    });

    it("sets message to null when it is missing or blank", () => {
      expect(validateLead(valid).data.message).toBeNull();
      expect(validateLead({ ...valid, message: "   " }).data.message).toBeNull();
    });
  });

  describe("name", () => {
    it("is required", () => {
      expect(validateLead({ email: valid.email }).errors).toHaveProperty("name");
    });

    it("rejects 1 character", () => {
      expect(validateLead({ ...valid, name: "A" }).errors).toHaveProperty("name");
    });

    it("accepts 2 characters (lower limit)", () => {
      expect(validateLead({ ...valid, name: "Al" }).errors).not.toHaveProperty("name");
    });

    it("accepts 100 characters (upper limit)", () => {
      expect(validateLead({ ...valid, name: "A".repeat(100) }).errors).not.toHaveProperty("name");
    });

    it("rejects 101 characters", () => {
      expect(validateLead({ ...valid, name: "A".repeat(101) }).errors).toHaveProperty("name");
    });

    it("rejects a name made only of spaces", () => {
      expect(validateLead({ ...valid, name: "     " }).errors).toHaveProperty("name");
    });

    it("rejects a non-string name", () => {
      expect(validateLead({ ...valid, name: 12345 }).errors).toHaveProperty("name");
    });
  });

  describe("email", () => {
    it("is required", () => {
      expect(validateLead({ name: valid.name }).errors).toHaveProperty("email");
    });

    it.each(["laura", "laura@", "@empresa.com", "laura@empresa", "laura empresa@x.com", ""])(
      "rejects invalid email %j",
      (email) => {
        expect(validateLead({ ...valid, email }).errors).toHaveProperty("email");
      }
    );

    it("rejects an email longer than 150 characters", () => {
      const long = "a".repeat(145) + "@x.com"; // 151 caracteres
      expect(validateLead({ ...valid, email: long }).errors).toHaveProperty("email");
    });
  });

  describe("message", () => {
    it("accepts 1000 characters (upper limit)", () => {
      expect(validateLead({ ...valid, message: "x".repeat(1000) }).errors).not.toHaveProperty("message");
    });

    it("rejects 1001 characters", () => {
      expect(validateLead({ ...valid, message: "x".repeat(1001) }).errors).toHaveProperty("message");
    });

    it("rejects a non-string message", () => {
      expect(validateLead({ ...valid, message: { a: 1 } }).errors).toHaveProperty("message");
    });
  });

  describe("subscribed", () => {
    it("rejects a non-boolean value", () => {
      expect(validateLead({ ...valid, subscribed: "yes" }).errors).toHaveProperty("subscribed");
    });
  });

  describe("bad bodies", () => {
    it.each([undefined, null, "text", 42, []])("returns errors for body %j", (body) => {
      const result = validateLead(body);
      expect(Object.keys(result.errors).length).toBeGreaterThan(0);
    });

    it("reports every invalid field at once", () => {
      const { errors } = validateLead({ name: "", email: "nope" });
      expect(Object.keys(errors).sort()).toEqual(["email", "name"]);
    });
  });
});

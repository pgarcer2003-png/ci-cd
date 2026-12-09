import { describe, it, expect } from "vitest";
import { sumar } from "../src/sumar.js";

describe("Funcion sumar", () => {
    it("Suma dos numeros correctamente", () => {
        expect(sumar(2, 3)).toBe(5);
    });
});
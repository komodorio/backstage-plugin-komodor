import {formatCamelCase} from "./formatCamelCase.ts";

describe("test utility functions", () => {
    it("should format camel case", () => {
        const result = formatCamelCase("helloWorld");
        expect(result).toBe("Hello World");
    })
})
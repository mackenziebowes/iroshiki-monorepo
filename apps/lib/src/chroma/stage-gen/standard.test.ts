import chroma from "chroma-js";
import { createStandardScale } from "./standard";
import { test, expect, describe, it } from "bun:test";

describe("Standard Stage Gen", () => {
	it("makes a palette", () => {
		const color = chroma("#EDEAE0");
		const palette = createStandardScale(color);
		console.log({ palette });
		expect(palette).toBeDefined();
	});
});

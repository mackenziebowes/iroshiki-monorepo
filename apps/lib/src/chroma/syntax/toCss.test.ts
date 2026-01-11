import chroma from "chroma-js";
import { createStandardScale } from "../stage-gen/standard";
import { scaleToCss } from "./toCSS";
import { expect, describe, it } from "bun:test";

describe("CSS Conversion", () => {
	const color = chroma("#EDEAE0");
	const palette = createStandardScale(color);
	it("returns data", () => {
		const css = scaleToCss(palette, "test");
		console.log({ css });
		expect(css).toBeDefined();
	});
});

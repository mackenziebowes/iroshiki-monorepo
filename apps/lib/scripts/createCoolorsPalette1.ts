import chroma from "chroma-js";
import { createStandardScale } from "../src/chroma/stage-gen/standard";
import { scaleToCss } from "../src/chroma/syntax/toCSS";
import { toLib } from "../src/chroma/persistence/toLocal";

const colours = [
	{ color: "#EDEAE0", name: "linen" },
	{ color: "#314749", name: "dark-slate" },
	{ color: "#273D49", name: "charcoal-blue" },
	{ color: "#362F27", name: "mocha" },
	{ color: "#3D0812", name: "mahogany" },
];

async function main() {
	const scales = colours.map(({ color, name }) => {
		return {
			name,
			palette: createStandardScale(chroma(color)),
		};
	});
	const css = scales
		.map(({ name, palette }) => {
			return scaleToCss(palette, name);
		})
		.join("\n");
	let finalPayload = `:root {\n`;
	for (const file of css) {
		finalPayload += file;
	}
	finalPayload += "};";
	await toLib(finalPayload, "palette.css");
}

main();

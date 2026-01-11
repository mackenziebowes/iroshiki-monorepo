import chroma, { type Color } from "chroma-js";

const rangePerToken = 100 / 11;

const whiteDistance = (color: Color) => {
	const white_actual = chroma("#ffffff");
	const distance = chroma.distance(white_actual, color);
	return distance;
};

const blackDistance = (color: Color) => {
	const black_actual = chroma("#000000");
	const distance = chroma.distance(black_actual, color);
	return distance;
};

const findWhite = (color: Color) => {
	const white_actual = chroma("#ffffff");
	let white_analogue = color;
	let difference = chroma.deltaE(white_actual, white_analogue);
	let count = 0;
	while (difference > 1.25 && count < 10) {
		white_analogue = white_analogue.set("oklch.l", "*1.1");
		difference = chroma.deltaE(white_actual, white_analogue);
		count++;
	}
	return white_analogue;
};

const findBlack = (color: Color) => {
	const black_actual = chroma("#000000");
	let black_analogue = color;
	let difference = chroma.deltaE(black_actual, black_analogue);
	let count = 0;
	while (difference > 1.25 && count < 10) {
		black_analogue = black_analogue.set("oklch.l", "*0.9");
		difference = chroma.deltaE(black_actual, black_analogue);
		count++;
	}
	return black_analogue;
};

export const createStandardScale = (color: Color) => {
	const white_distance = whiteDistance(color);
	const black_distance = blackDistance(color);
	// find white analogue by looping through .tint()
	const white_analogue = findWhite(color);
	// find black analogue by looping through .shade()
	const black_analogue = findBlack(color);
	// make a 3 part scale
	const scale = chroma
		.scale([white_analogue, color, black_analogue])
		.domain([0, white_distance, 100]);
	// return 11 tones
	const colors = scale.colors(11);
	return colors;
};

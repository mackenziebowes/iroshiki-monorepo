import chroma, { type Color } from "chroma-js";

const findWhite = (color: Color) => {
	const white_actual = chroma("#ffffff");
	let white_analogue = color;
	let difference = chroma.deltaE(white_actual, white_analogue);
	while (difference > 1.25) {
		white_analogue = white_analogue.tint();
		difference = chroma.deltaE(white_actual, white_analogue);
	}
	return white_analogue;
};

const findBlack = (color: Color) => {
	const black_actual = chroma("#000000");
	let black_analogue = color;
	let difference = chroma.deltaE(black_actual, black_analogue);
	while (difference > 1.25) {
		black_analogue = black_analogue.shade();
		difference = chroma.deltaE(black_actual, black_analogue);
	}
	return black_analogue;
};

export const createStandardScale = (color: Color) => {
	// find white analogue by looping through .tint()
	const white_analogue = findWhite(color);
	// find black analogue by looping through .shade()
	const black_analogue = findBlack(color);
	// make a 3 part scale
	const scale = chroma.scale([white_analogue, color, black_analogue]);
	// return 11 tones
	const colors = scale.colors(11);
	return colors;
};

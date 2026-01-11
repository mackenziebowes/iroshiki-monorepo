const idxToTwIdx = (idx: number) => {
	// for now, just go straight to 11 tones
	switch (idx) {
		case 0:
			return "50";
		case 10:
			return "950";
		default:
			return `${idx}00`;
	}
};

const createPayload = (palette: string[], name: string) => {
	let payload = "";
	palette.forEach((color, idx) => {
		payload += `\t--color-${name}-${idxToTwIdx(idx)}: ${color};\n`;
	});
	return payload;
};

export const scaleToCss = (palette: string[], name: string) => {
	return createPayload(palette, name);
};

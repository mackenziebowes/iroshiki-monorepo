import { NextRequest, NextResponse } from "next/server";
import chroma from "chroma-js";

export async function GET(request: NextRequest) {
	const searchParams = request.nextUrl.searchParams;
	const hex = searchParams.get("hex");

	if (!hex) {
		return NextResponse.json(
			{ error: "Missing hex parameter" },
			{ status: 400 }
		);
	}

	try {
		const palette = generateTailwindPalette(hex);
		return NextResponse.json(palette);
	} catch (error) {
		return NextResponse.json(
			{ error: "Invalid hex color", message: (error as Error).message },
			{ status: 400 }
		);
	}
}

export async function POST(request: NextRequest) {
	const body = await request.json();
	const { hex } = body;

	if (!hex) {
		return NextResponse.json(
			{ error: "Missing hex in request body" },
			{ status: 400 }
		);
	}

	try {
		const palette = generateTailwindPalette(hex);
		return NextResponse.json(palette);
	} catch (error) {
		return NextResponse.json(
			{ error: "Invalid hex color", message: (error as Error).message },
			{ status: 400 }
		);
	}
}

function generateTailwindPalette(hex: string) {
	const steps = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950];
	const palette: Record<number, string> = {};

	steps.forEach((step) => {
		let scale: chroma.Color;
		if (step < 500) {
			const lightness = 95 - (step / 500) * 44;
			scale = chroma(hex).set("hsl.l", lightness / 100);
		} else {
			const lightness = 50 - ((step - 500) / 500) * 40;
			scale = chroma(hex).set("hsl.l", lightness / 100);
		}
		palette[step] = scale.hex();
	});

	return palette;
}

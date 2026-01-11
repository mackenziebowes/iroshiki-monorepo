"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { usePalette } from "@/contexts/palette-context";

export function PaletteGeneratorForm() {
	const [hex, setHex] = useState("");
	const [loading, setLoading] = useState(false);
	const { addPalette } = usePalette();

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		setLoading(true);

		try {
			const response = await fetch(`/api/palette?hex=${hex}`);
			const data = await response.json();

			console.log("Palette result:", data);
			addPalette(hex, data);
		} catch (error) {
			console.error("Error fetching palette:", error);
		} finally {
			setLoading(false);
		}
	};

	return (
		<Card className="w-full max-w-md">
			<CardContent className="pt-6">
				<form
					onSubmit={handleSubmit}
					className="flex flex-col gap-4"
				>
					<div>
						<label
							htmlFor="hex"
							className="text-sm font-medium"
						>
							Hex Color
						</label>
						<Input
							id="hex"
							type="text"
							placeholder="#3b82f6"
							value={hex}
							onChange={(e) => setHex(e.target.value)}
							disabled={loading}
						/>
					</div>
					<Button
						type="submit"
						disabled={loading}
					>
						{loading ? "Generating..." : "Generate Palette"}
					</Button>
				</form>
			</CardContent>
		</Card>
	);
}

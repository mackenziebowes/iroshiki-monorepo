"use client";
import { usePalette } from "@/contexts/palette-context";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ColorChip } from "@/components/custom/color-chip";
import { Check } from "lucide-react";

export function PaletteList() {
	const { palettes, removePalette, activePalette, setActivePalette } =
		usePalette();

	if (palettes.length === 0) {
		return (
			<Card className="w-full max-w-md">
				<CardContent className="pt-6">
					<p className="text-muted-foreground text-center">
						No palettes generated yet.
					</p>
				</CardContent>
			</Card>
		);
	}

	return (
		<div className="flex flex-col gap-4 w-full max-w-2xl">
			{palettes.map((palette) => (
				<Card
					key={palette.id}
					className={
						activePalette?.id === palette.id ? "ring-2 ring-primary" : ""
					}
				>
					<CardHeader>
						<CardTitle className="flex items-center justify-between">
							<span className="flex items-center gap-2">
								<span
									className="size-6 rounded border"
									style={{ backgroundColor: palette.hex }}
								/>
								{palette.hex}
								{activePalette?.id === palette.id && (
									<Check className="size-4 text-primary" />
								)}
							</span>
							<div className="flex items-center gap-2">
								<Button
									variant={
										activePalette?.id === palette.id ? "default" : "outline"
									}
									size="sm"
									onClick={() =>
										setActivePalette(
											activePalette?.id === palette.id ? null : palette
										)
									}
								>
									{activePalette?.id === palette.id ? "Active" : "Preview"}
								</Button>
								<Button
									variant="ghost"
									size="sm"
									onClick={() => removePalette(palette.id)}
								>
									Remove
								</Button>
							</div>
						</CardTitle>
					</CardHeader>
					<CardContent>
						<div className="flex flex-wrap gap-2">
							{Object.entries(palette.palette).map(([step, hex]) => (
								<ColorChip
									key={step}
									hex={hex}
									label={step}
									size="md"
								/>
							))}
						</div>
					</CardContent>
				</Card>
			))}
		</div>
	);
}

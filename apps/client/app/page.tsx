import { PaletteGeneratorForm } from "@/components/custom/palette-generator-form";
import { PaletteList } from "@/components/custom/palette-list";
import { ComponentGallery } from "@/components/custom/component-gallery";

export default function Home() {
	return (
		<main className="min-h-screen bg-background text-foreground p-8">
			<div className="mx-auto max-w-6xl space-y-8">
				<div className="text-center space-y-2">
					<h1 className="text-4xl font-bold">Palette Generator</h1>
					<p className="text-muted-foreground">
						Generate Tailwind color palettes from hex codes and preview them in real-time
					</p>
				</div>
				<div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
					<div className="lg:col-span-1 space-y-8">
						<PaletteGeneratorForm />
						<PaletteList />
					</div>
					<div className="lg:col-span-2">
						<ComponentGallery />
					</div>
				</div>
			</div>
		</main>
	);
}

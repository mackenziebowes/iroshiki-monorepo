import { mkdir, writeFile } from "node:fs/promises";
import { cwd } from "node:process";
import { join } from "node:path";

export const toLib = async (payload: string, name: string) => {
	const libPath = join(cwd(), "/data");
	await mkdir(libPath, { recursive: true });
	const filePath = join(libPath, name);
	await writeFile(filePath, payload, "utf-8");
};

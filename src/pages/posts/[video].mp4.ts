import { readFile, readdir } from "node:fs/promises";
import { resolve } from "node:path";
import type { APIRoute } from "astro";

const postsDirectory = resolve("src/content/posts");

export async function getStaticPaths() {
	const entries = await readdir(postsDirectory, { withFileTypes: true });
	return entries
		.filter((entry) => entry.isFile() && entry.name.endsWith(".mp4"))
		.map(({ name }) => ({ params: { video: name.slice(0, -4) }, props: { name } }));
}

export const GET: APIRoute = async ({ props }) => {
	const bytes = await readFile(resolve(postsDirectory, props.name));
	return new Response(new Uint8Array(bytes), { headers: { "Content-Type": "video/mp4" } });
};

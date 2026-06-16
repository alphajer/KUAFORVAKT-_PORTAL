import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';
import dotenv from 'dotenv';

dotenv.config();

export default defineConfig({
	plugins: [
		{
			name: 'startup-log',
			init() {
				console.log(`🚀 Mod: ${process.env.NODE_ENV ?? 'development'}`);
			}
		},
		sveltekit()
	]
});
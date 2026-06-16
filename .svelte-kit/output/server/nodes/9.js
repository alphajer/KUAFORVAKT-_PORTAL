import * as server from '../entries/pages/user/_page.server.ts.js';

export const index = 9;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/user/_page.svelte.js')).default;
export { server };
export const server_id = "src/routes/user/+page.server.ts";
export const imports = ["_app/immutable/nodes/9.Cbz1zWcz.js"];
export const stylesheets = [];
export const fonts = [];

import * as server from '../entries/pages/user/profile/_page.server.ts.js';

export const index = 11;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/user/profile/_page.svelte.js')).default;
export { server };
export const server_id = "src/routes/user/profile/+page.server.ts";
export const imports = ["_app/immutable/nodes/11.CuPqIh79.js"];
export const stylesheets = [];
export const fonts = [];

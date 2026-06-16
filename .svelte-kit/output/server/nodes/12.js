import * as server from '../entries/pages/user/tickets/_page.server.ts.js';

export const index = 12;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/user/tickets/_page.svelte.js')).default;
export { server };
export const server_id = "src/routes/user/tickets/+page.server.ts";
export const imports = ["_app/immutable/nodes/12.C0V3T5Ug.js"];
export const stylesheets = [];
export const fonts = [];

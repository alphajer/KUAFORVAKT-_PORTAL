import * as server from '../entries/pages/admin/tickets/_page.server.ts.js';

export const index = 7;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/admin/tickets/_page.svelte.js')).default;
export { server };
export const server_id = "src/routes/admin/tickets/+page.server.ts";
export const imports = ["_app/immutable/nodes/7.BQXA0Ytb.js"];
export const stylesheets = [];
export const fonts = [];

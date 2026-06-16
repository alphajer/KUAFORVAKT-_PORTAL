import * as server from '../entries/pages/admin/customers/_page.server.ts.js';

export const index = 6;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/admin/customers/_page.svelte.js')).default;
export { server };
export const server_id = "src/routes/admin/customers/+page.server.ts";
export const imports = ["_app/immutable/nodes/6.DOip_kUt.js"];
export const stylesheets = [];
export const fonts = [];

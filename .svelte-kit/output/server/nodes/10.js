import * as server from '../entries/pages/user/payment/_page.server.ts.js';

export const index = 10;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/user/payment/_page.svelte.js')).default;
export { server };
export const server_id = "src/routes/user/payment/+page.server.ts";
export const imports = ["_app/immutable/nodes/10.B0U_WG-6.js"];
export const stylesheets = [];
export const fonts = [];

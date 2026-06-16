import "clsx";
import { S as Sidebar } from "../../../chunks/Sidebar.js";
function _layout($$renderer, $$props) {
  let { children } = $$props;
  $$renderer.push(`<div class="flex min-h-screen bg-gray-100">`);
  Sidebar($$renderer, { role: "customer" });
  $$renderer.push(`<!----> <main class="flex-1">`);
  children($$renderer);
  $$renderer.push(`<!----></main></div>`);
}
export {
  _layout as default
};

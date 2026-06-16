import { g as getContext, e as escape_html, b as ensure_array_like, f as store_get, a as attr, c as attr_class, u as unsubscribe_stores } from "./index.js";
import "clsx";
import "@sveltejs/kit/internal";
import "./exports.js";
import "./utils2.js";
import "@sveltejs/kit/internal/server";
import "./root.js";
import "./state.svelte.js";
import { U as UsersIcon, T as TagIcon } from "./tag.js";
import { C as CreditCardIcon } from "./credit-card.js";
const getStores = () => {
  const stores$1 = getContext("__svelte__");
  return {
    /** @type {typeof page} */
    page: {
      subscribe: stores$1.page.subscribe
    },
    /** @type {typeof navigating} */
    navigating: {
      subscribe: stores$1.navigating.subscribe
    },
    /** @type {typeof updated} */
    updated: stores$1.updated
  };
};
const page = {
  subscribe(fn) {
    const store = getStores().page;
    return store.subscribe(fn);
  }
};
const BarChartIcon = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20stroke='currentColor'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'%20class='feather%20feather-bar-chart'%3e%3cline%20x1='12'%20y1='20'%20x2='12'%20y2='10'%3e%3c/line%3e%3cline%20x1='18'%20y1='20'%20x2='18'%20y2='4'%3e%3c/line%3e%3cline%20x1='6'%20y1='20'%20x2='6'%20y2='16'%3e%3c/line%3e%3c/svg%3e";
const HomeIcon = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20stroke='currentColor'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'%20class='feather%20feather-home'%3e%3cpath%20d='M3%209l9-7%209%207v11a2%202%200%200%201-2%202H5a2%202%200%200%201-2-2z'%3e%3c/path%3e%3cpolyline%20points='9%2022%209%2012%2015%2012%2015%2022'%3e%3c/polyline%3e%3c/svg%3e";
const UserIcon = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20stroke='currentColor'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'%20class='feather%20feather-user'%3e%3cpath%20d='M20%2021v-2a4%204%200%200%200-4-4H8a4%204%200%200%200-4%204v2'%3e%3c/path%3e%3ccircle%20cx='12'%20cy='7'%20r='4'%3e%3c/circle%3e%3c/svg%3e";
const LogOutIcon = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20stroke='currentColor'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'%20class='feather%20feather-log-out'%3e%3cpath%20d='M9%2021H5a2%202%200%200%201-2-2V5a2%202%200%200%201%202-2h4'%3e%3c/path%3e%3cpolyline%20points='16%2017%2021%2012%2016%207'%3e%3c/polyline%3e%3cline%20x1='21'%20y1='12'%20x2='9'%20y2='12'%3e%3c/line%3e%3c/svg%3e";
function Sidebar($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    var $$store_subs;
    const { role } = $$props;
    const adminLinks = [
      { href: "/admin", label: "Dashboard", icon: BarChartIcon },
      {
        href: "/admin/customers",
        label: "Müşteriler",
        icon: UsersIcon
      },
      {
        href: "/admin/tickets",
        label: "Destek Talepleri",
        icon: TagIcon
      }
    ];
    const userLinks = [
      { href: "/user", label: "Ana Sayfa", icon: HomeIcon },
      { href: "/user/profile", label: "Profil", icon: UserIcon },
      {
        href: "/user/payment",
        label: "Ödemeler",
        icon: CreditCardIcon
      },
      {
        href: "/user/tickets",
        label: "Destek Talepleri",
        icon: TagIcon
      }
    ];
    const links = role === "admin" ? adminLinks : userLinks;
    $$renderer2.push(`<aside class="w-64 min-h-screen bg-gray-900 text-white flex flex-col"><div class="p-6 border-b border-gray-800"><h1 class="text-xl font-bold text-primary-400">BerberVakti | KuaförVakti</h1> <p class="text-xs text-gray-400 mt-1">${escape_html(role === "admin" ? "Admin Panel" : "Berber Portal")}</p></div> <nav class="flex-1 p-4"><ul class="space-y-2"><!--[-->`);
    const each_array = ensure_array_like(links);
    for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
      let link = each_array[$$index];
      const isActive = store_get($$store_subs ??= {}, "$page", page).url.pathname === link.href || link.href !== "/admin" && link.href !== "/user" && store_get($$store_subs ??= {}, "$page", page).url.pathname.startsWith(link.href);
      $$renderer2.push(`<li><a${attr("href", link.href)}${attr_class(`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${isActive ? "bg-primary-600 text-white" : "text-gray-300 hover:bg-gray-800 hover:text-white"}`)}><img${attr("src", link.icon)} alt="" class="w-5 h-5 brightness-0 invert"/> <span>${escape_html(link.label)}</span></a></li>`);
    }
    $$renderer2.push(`<!--]--></ul></nav> <div class="p-4 border-t border-gray-800"><a href="/login" class="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-300 hover:bg-gray-800 hover:text-white transition-colors"><img${attr("src", LogOutIcon)} alt="" class="w-5 h-5 brightness-0 invert"/> <span>Çıkış Yap</span></a></div></aside>`);
    if ($$store_subs) unsubscribe_stores($$store_subs);
  });
}
export {
  Sidebar as S
};

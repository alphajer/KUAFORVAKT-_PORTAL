import { b as ensure_array_like, e as escape_html, c as attr_class } from "../../../../chunks/index.js";
import { N as Navbar } from "../../../../chunks/Navbar.js";
import "@sveltejs/kit/internal";
import "../../../../chunks/exports.js";
import "../../../../chunks/utils2.js";
import "@sveltejs/kit/internal/server";
import "../../../../chunks/root.js";
import "../../../../chunks/state.svelte.js";
function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { data } = $$props;
    Navbar($$renderer2, { title: "Müşteriler" });
    $$renderer2.push(`<!----> <div class="p-6"><div class="mb-6 flex justify-between items-center"><p class="text-gray-500">Tüm müşterileri ve aboneliklerini yönetin</p> <button class="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 flex items-center gap-2"><span>+</span> Yeni Müşteri Ekle</button></div> <div class="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden"><table class="w-full"><thead class="bg-gray-50"><tr><th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Müşteri</th><th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Slug / URL</th><th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Abonelik</th><th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Durum</th><th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Bitiş Tarihi</th><th class="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">İşlemler</th></tr></thead><tbody class="divide-y divide-gray-200"><!--[-->`);
    const each_array = ensure_array_like(data.users);
    for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
      let user = each_array[$$index];
      const sub = data.subscriptions.find((s) => s.user_id === user.id);
      const plan = sub ? data.plans.find((p) => p.id === sub.plan_id) : null;
      $$renderer2.push(`<tr class="hover:bg-gray-50"><td class="px-6 py-4"><div class="flex items-center"><div class="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center"><span class="text-primary-600 font-medium">${escape_html(user.name.charAt(0))}</span></div> <div class="ml-4"><p class="font-medium text-gray-800">${escape_html(user.name)}</p> <p class="text-sm text-gray-500">${escape_html(user.tel_no)}</p></div></div></td><td class="px-6 py-4"><p class="text-sm font-mono text-gray-800">${escape_html(user.slug_code || "-")}</p> <p class="text-xs text-gray-500 truncate max-w-[200px]">${escape_html(user.url || "-")}</p></td><td class="px-6 py-4"><p class="text-sm font-medium text-gray-800">${escape_html(plan?.name || "Yok")}</p> <p class="text-xs text-gray-500">${escape_html(sub?.billing_period || "-")}</p></td><td class="px-6 py-4"><span${attr_class(`px-2 py-1 text-xs font-medium rounded-full ${user.is_active ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`)}>${escape_html(user.is_active ? "Aktif" : "Pasif")}</span> `);
      if (sub) {
        $$renderer2.push("<!--[0-->");
        $$renderer2.push(`<span${attr_class(`ml-1 px-2 py-1 text-xs font-medium rounded-full ${sub.status === "active" ? "bg-blue-100 text-blue-700" : sub.status === "trial" ? "bg-purple-100 text-purple-700" : sub.status === "expired" ? "bg-red-100 text-red-700" : "bg-gray-100 text-gray-700"}`)}>${escape_html(sub.status)}</span>`);
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--></td><td class="px-6 py-4 text-sm text-gray-500">${escape_html(sub?.expires_at ? new Date(sub.expires_at).toLocaleDateString("tr-TR") : "-")}</td><td class="px-6 py-4 text-right"><button class="text-primary-600 hover:text-primary-800 text-sm font-medium">Abonelik Ekle</button> <button class="ml-3 text-green-600 hover:text-green-800 text-sm font-medium">Ödeme Ekle</button></td></tr>`);
    }
    $$renderer2.push(`<!--]--></tbody></table></div></div> `);
    {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]--> `);
    {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]--> `);
    {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]-->`);
  });
}
export {
  _page as default
};

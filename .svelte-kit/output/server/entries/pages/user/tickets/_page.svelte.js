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
    Navbar($$renderer2, { title: "Destek Talepleri" });
    $$renderer2.push(`<!----> <div class="p-6"><div class="mb-6 flex justify-between items-center"><div><h1 class="text-2xl font-bold text-gray-800">Destek Taleplerim</h1> <p class="text-gray-500">Talep oluşturun ve mevcut taleplerinizi görüntüleyin</p></div> <button class="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 flex items-center gap-2"><span>+</span> Yeni Talep</button></div> <div class="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">`);
    if (data.tickets.length > 0) {
      $$renderer2.push("<!--[0-->");
      $$renderer2.push(`<table class="w-full"><thead class="bg-gray-50"><tr><th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Başlık</th><th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Tür</th><th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Öncelik</th><th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Durum</th><th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Tarih</th><th class="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">İşlemler</th></tr></thead><tbody class="divide-y divide-gray-200"><!--[-->`);
      const each_array = ensure_array_like(data.tickets);
      for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
        let ticket = each_array[$$index];
        $$renderer2.push(`<tr class="hover:bg-gray-50"><td class="px-6 py-4"><p class="font-medium text-gray-800">${escape_html(ticket.title)}</p> <p class="text-sm text-gray-500 truncate max-w-[300px]">${escape_html(ticket.body)}</p></td><td class="px-6 py-4"><span class="px-2 py-1 text-xs font-medium rounded-full bg-gray-100 text-gray-700">${escape_html(ticket.request_type)}</span></td><td class="px-6 py-4"><span${attr_class(`px-2 py-1 text-xs font-medium rounded-full ${ticket.priority === "high" ? "bg-red-100 text-red-700" : ticket.priority === "medium" ? "bg-yellow-100 text-yellow-700" : "bg-green-100 text-green-700"}`)}>${escape_html(ticket.priority)}</span></td><td class="px-6 py-4"><span${attr_class(`px-2 py-1 text-xs font-medium rounded-full ${ticket.status === "open" ? "bg-yellow-100 text-yellow-700" : ticket.status === "in_progress" ? "bg-blue-100 text-blue-700" : ticket.status === "resolved" ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-700"}`)}>${escape_html(ticket.status)}</span></td><td class="px-6 py-4 text-sm text-gray-500">${escape_html(new Date(ticket.created_at).toLocaleDateString("tr-TR"))}</td><td class="px-6 py-4 text-right"><button class="text-primary-600 hover:text-primary-800 text-sm font-medium">Detay</button></td></tr>`);
      }
      $$renderer2.push(`<!--]--></tbody></table>`);
    } else {
      $$renderer2.push("<!--[-1-->");
      $$renderer2.push(`<div class="p-8 text-center text-gray-500"><span class="text-4xl mb-3 block">🎫</span> <p>Henüz destek talebiniz bulunmuyor.</p> <button class="mt-3 text-primary-600 hover:text-primary-800 font-medium">Yeni talep oluştur</button></div>`);
    }
    $$renderer2.push(`<!--]--></div></div> `);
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

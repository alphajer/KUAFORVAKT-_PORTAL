import { b as ensure_array_like, e as escape_html, c as attr_class, d as derived } from "../../../../chunks/index.js";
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
    let filterStatus = "all";
    let filterPriority = "all";
    const filteredTickets = derived(() => data.tickets.filter((ticket) => {
      return true;
    }));
    Navbar($$renderer2, { title: "Destek Talepleri" });
    $$renderer2.push(`<!----> <div class="p-6"><div class="mb-6 flex gap-4">`);
    $$renderer2.select(
      {
        value: filterStatus,
        class: "px-4 py-2 border border-gray-300 rounded-lg text-sm"
      },
      ($$renderer3) => {
        $$renderer3.option({ value: "all" }, ($$renderer4) => {
          $$renderer4.push(`Tüm Durumlar`);
        });
        $$renderer3.option({ value: "open" }, ($$renderer4) => {
          $$renderer4.push(`Açık`);
        });
        $$renderer3.option({ value: "in_progress" }, ($$renderer4) => {
          $$renderer4.push(`İşlemde`);
        });
        $$renderer3.option({ value: "resolved" }, ($$renderer4) => {
          $$renderer4.push(`Çözüldü`);
        });
        $$renderer3.option({ value: "closed" }, ($$renderer4) => {
          $$renderer4.push(`Kapalı`);
        });
      }
    );
    $$renderer2.push(` `);
    $$renderer2.select(
      {
        value: filterPriority,
        class: "px-4 py-2 border border-gray-300 rounded-lg text-sm"
      },
      ($$renderer3) => {
        $$renderer3.option({ value: "all" }, ($$renderer4) => {
          $$renderer4.push(`Tüm Öncelikler`);
        });
        $$renderer3.option({ value: "high" }, ($$renderer4) => {
          $$renderer4.push(`Yüksek`);
        });
        $$renderer3.option({ value: "medium" }, ($$renderer4) => {
          $$renderer4.push(`Orta`);
        });
        $$renderer3.option({ value: "low" }, ($$renderer4) => {
          $$renderer4.push(`Düşük`);
        });
      }
    );
    $$renderer2.push(`</div> <div class="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden"><table class="w-full"><thead class="bg-gray-50"><tr><th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Talep</th><th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Müşteri</th><th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Tür</th><th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Öncelik</th><th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Durum</th><th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Tarih</th><th class="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">İşlemler</th></tr></thead><tbody class="divide-y divide-gray-200"><!--[-->`);
    const each_array = ensure_array_like(filteredTickets());
    for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
      let ticket = each_array[$$index];
      $$renderer2.push(`<tr class="hover:bg-gray-50"><td class="px-6 py-4"><p class="font-medium text-gray-800">${escape_html(ticket.title)}</p> <p class="text-sm text-gray-500 truncate max-w-[300px]">${escape_html(ticket.body)}</p></td><td class="px-6 py-4"><p class="font-medium text-gray-800">${escape_html(ticket.users.name)}</p> <p class="text-xs text-gray-500">${escape_html(ticket.users.tel_no)}</p></td><td class="px-6 py-4"><span class="px-2 py-1 text-xs font-medium rounded-full bg-gray-100 text-gray-700">${escape_html(ticket.request_type)}</span></td><td class="px-6 py-4"><span${attr_class(`px-2 py-1 text-xs font-medium rounded-full ${ticket.priority === "high" ? "bg-red-100 text-red-700" : ticket.priority === "medium" ? "bg-yellow-100 text-yellow-700" : "bg-green-100 text-green-700"}`)}>${escape_html(ticket.priority)}</span></td><td class="px-6 py-4"><span${attr_class(`px-2 py-1 text-xs font-medium rounded-full ${ticket.status === "open" ? "bg-yellow-100 text-yellow-700" : ticket.status === "in_progress" ? "bg-blue-100 text-blue-700" : ticket.status === "resolved" ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-700"}`)}>${escape_html(ticket.status)}</span></td><td class="px-6 py-4 text-sm text-gray-500">${escape_html(new Date(ticket.created_at).toLocaleDateString("tr-TR"))}</td><td class="px-6 py-4 text-right"><button class="text-primary-600 hover:text-primary-800 text-sm font-medium">Detay</button></td></tr>`);
    }
    $$renderer2.push(`<!--]-->`);
    if (filteredTickets().length === 0) {
      $$renderer2.push("<!--[0-->");
      $$renderer2.push(`<tr><td colspan="7" class="px-6 py-8 text-center text-gray-500">Bu filtrelere uygun talep bulunamadı.</td></tr>`);
    } else {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]--></tbody></table></div></div> `);
    {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]-->`);
  });
}
export {
  _page as default
};

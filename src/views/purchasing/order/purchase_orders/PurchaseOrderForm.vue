<template>
  <div class="space-y-6 p-1 md:p-2">
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      <div>
        <span class="px-2.5 py-0.5 text-xs font-semibold rounded-md bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-300">
          Modul 3 : Purchasing (2.2)
        </span>
        <h1 class="text-2xl font-bold tracking-tight text-slate-900 dark:text-white mt-1">{{ pageTitle }}</h1>
        <p class="text-sm text-slate-500 dark:text-slate-400">
          {{ pageDescription }}
        </p>
      </div>
      <Button variant="outline" size="sm" class="flex items-center gap-1.5" @click="router.push('/purchasing/order/purchase-orders')">
        <ArrowLeft class="w-4 h-4" />
        <span>Kembali</span>
      </Button>
    </div>

    <div
      v-if="loadingPo"
      class="p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400"
    >
      <RefreshCw class="w-4 h-4 shrink-0 animate-spin text-emerald-600" />
      <span>Memuat data Purchase Order...</span>
    </div>

    <form class="grid grid-cols-1 lg:grid-cols-3 gap-4" @submit.prevent="handleSubmit">
      <div class="lg:col-span-2 space-y-4">
        <Card class="border-slate-200 dark:border-slate-800 shadow-xs">
          <CardHeader class="pb-2">
            <CardTitle class="text-base">Tujuan Pemesanan</CardTitle>
            <CardDescription>Pilih supplier aktif dan jadwal pengiriman yang diharapkan.</CardDescription>
          </CardHeader>
          <CardContent class="space-y-4">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label class="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Supplier <span class="text-rose-500">*</span>
                </label>
                <select
                  v-model="form.supplier_id"
                  required
                  class="w-full h-9 rounded-md border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-3 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  <option value="" disabled>Pilih supplier distributor</option>
                  <option v-for="supplier in supplierOptions" :key="supplier.id" :value="supplier.id">
                    {{ supplier.nama_supplier }} ({{ supplier.kode_supplier }}) &middot; TOP {{ supplier.term_of_payment }} hari{{ supplier.is_active ? "" : " · nonaktif" }}
                  </option>
                </select>
                <div
                  v-if="selectedSupplier"
                  class="mt-2 p-2 rounded-md bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200/60 dark:border-emerald-800/60 text-xs text-emerald-800 dark:text-emerald-300 flex items-center justify-between gap-2"
                >
                  <div class="flex items-center gap-1.5 truncate">
                    <Truck class="w-3.5 h-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                    <span class="truncate">
                      <strong>{{ selectedSupplier.nama_supplier }}</strong>
                      <span v-if="selectedSupplier.kontak_sales"> &middot; Kontak: {{ selectedSupplier.kontak_sales }}</span>
                    </span>
                  </div>
                  <Badge variant="outline" class="shrink-0 bg-white dark:bg-slate-900 text-emerald-700 dark:text-emerald-300 border-emerald-300 dark:border-emerald-800 text-[10px]">
                    {{ catalogs.length }} barang di katalog
                  </Badge>
                </div>
                <p v-if="supplierOptions.length === 0" class="text-xs text-amber-600 dark:text-amber-400 mt-1">
                  Belum ada supplier aktif. Daftarkan dulu di menu Supplier.
                </p>
              </div>
              <div>
                <label class="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Estimasi Tanggal Tiba
                </label>
                <Input v-model="form.tgl_estimasi_tiba" type="date" />
              </div>
            </div>
            <div>
              <label class="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Catatan PO</label>
              <textarea
                v-model="form.catatan"
                rows="2"
                placeholder="Instruksi pengiriman, jam bongkar, dsb."
                class="w-full text-sm rounded-md border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-3 py-2 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
          </CardContent>
        </Card>

        <Card class="border-slate-200 dark:border-slate-800 shadow-xs">
          <CardHeader class="pb-2 flex flex-row items-center justify-between">
            <div>
              <CardTitle class="text-base">Rincian Barang</CardTitle>
              <CardDescription>Tentukan qty dalam satuan beli; sistem mengonversi ke Pcs.</CardDescription>
            </div>
            <Badge variant="outline" class="bg-slate-500/10 text-slate-600 dark:text-slate-300 border-slate-500/30">
              {{ rows.length }} barang
            </Badge>
          </CardHeader>
          <CardContent class="space-y-4">
            <!-- Alert Status Supplier & Katalog -->
            <div
              v-if="!form.supplier_id"
              class="p-3 bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/80 rounded-lg flex items-start gap-2.5 text-xs text-amber-800 dark:text-amber-300"
            >
              <AlertCircle class="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
              <div>
                <p class="font-semibold">Pilih Supplier Terlebih Dahulu</p>
                <p class="text-amber-700 dark:text-amber-400 mt-0.5">
                  Pilih supplier/distributor pada form di atas. Sistem akan menampilkan daftar barang kulakan dan harga HPP yang terdaftar di katalog supplier tersebut.
                </p>
              </div>
            </div>

            <div
              v-else-if="loadingCatalogs"
              class="p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400"
            >
              <RefreshCw class="w-4 h-4 shrink-0 animate-spin text-emerald-600" />
              <span>Memuat katalog barang dari supplier {{ selectedSupplier?.nama_supplier }}...</span>
            </div>

            <div
              v-else-if="catalogs.length === 0"
              class="p-3 bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800/80 rounded-lg flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs text-rose-800 dark:text-rose-300"
            >
              <div class="flex items-start sm:items-center gap-2">
                <AlertTriangle class="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5 sm:mt-0" />
                <span>
                  Supplier <strong>{{ selectedSupplier?.nama_supplier }}</strong> belum memiliki barang di katalog harga.
                </span>
              </div>
              <Button
                type="button"
                variant="outline"
                size="sm"
                class="h-7 text-xs border-rose-300 text-rose-700 hover:bg-rose-100 dark:border-rose-800 dark:text-rose-300 shrink-0"
                @click="router.push('/purchasing/master/supplier-catalogs/form')"
              >
                Tambah ke Katalog
              </Button>
            </div>

            <!-- Pemilih Barang (Berdasarkan Katalog Supplier) -->
            <div class="space-y-1.5">
              <div class="flex flex-col md:flex-row gap-2">
                <div class="relative w-full md:flex-1">
                  <Search class="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                  <Input
                    v-model="itemSearch"
                    :disabled="!form.supplier_id || loadingCatalogs || catalogs.length === 0"
                    :placeholder="
                      !form.supplier_id
                        ? 'Pilih supplier terlebih dahulu...'
                        : catalogs.length === 0
                        ? 'Supplier belum memiliki barang di katalog...'
                        : 'Cari barang dalam katalog supplier...'
                    "
                    class="pl-9 bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800 disabled:opacity-60"
                  />
                </div>
                <select
                  :value="''"
                  :disabled="!form.supplier_id || loadingCatalogs || availableItems.length === 0"
                  class="h-9 rounded-md border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 px-3 text-sm text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 md:w-80 disabled:opacity-60 disabled:cursor-not-allowed"
                  @change="addItem(($event.target as HTMLSelectElement).value, $event)"
                >
                  <option value="" disabled>
                    {{
                      !form.supplier_id
                        ? 'Pilih supplier terlebih dahulu...'
                        : loadingCatalogs
                        ? 'Memuat katalog supplier...'
                        : catalogs.length === 0
                        ? 'Belum ada barang di katalog'
                        : availableItems.length === 0
                        ? 'Semua barang katalog sudah ditambahkan'
                        : 'Tambah barang dari katalog...'
                    }}
                  </option>
                  <option v-for="item in availableItems" :key="item.id" :value="item.id">
                    {{ item.nama_barang }} ({{ item.barcode }}) &middot; Rp {{ formatNumber(item.harga_modal) }}
                  </option>
                </select>
              </div>
              <p v-if="form.supplier_id && !loadingCatalogs && catalogs.length > 0" class="text-[11px] text-slate-500 dark:text-slate-400">
                Menampilkan barang dari katalog <strong>{{ selectedSupplier?.nama_supplier }}</strong> ({{ availableItems.length }} barang tersedia untuk ditambahkan).
              </p>
            </div>

            <div v-if="rows.length === 0" class="py-10 text-center text-slate-500">
              <Boxes class="w-10 h-10 mx-auto text-slate-300 dark:text-slate-600 mb-2" />
              <p class="font-medium text-slate-700 dark:text-slate-300">Belum ada barang dipesan</p>
              <p class="text-xs text-slate-400 mt-1">Gunakan pemilih di atas untuk menambahkan barang.</p>
            </div>

            <div v-else class="space-y-3">
              <div
                v-for="(row, index) in rows"
                :key="row.item_id"
                class="p-3 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-900/40"
              >
                <div class="flex items-start justify-between gap-3">
                  <div class="min-w-0">
                    <p class="font-medium text-slate-900 dark:text-white truncate">{{ itemOf(row.item_id)?.nama_barang }}</p>
                    <p class="text-xs text-slate-500 font-mono">{{ itemOf(row.item_id)?.barcode }}</p>
                    <p
                      v-if="!loadingCatalogs && !isCatalogItem(row.item_id)"
                      class="text-[10px] font-semibold text-rose-600 dark:text-rose-400 mt-1"
                    >
                      Barang ini tidak lagi tersedia di katalog supplier saat ini.
                    </p>
                  </div>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    class="h-8 w-8 p-0 text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 shrink-0"
                    title="Hapus baris"
                    @click="removeRow(index)"
                  >
                    <Trash2 class="w-4 h-4" />
                  </Button>
                </div>

                <div class="grid grid-cols-2 md:grid-cols-4 gap-3 mt-3">
                  <div>
                    <label class="block text-[11px] font-semibold text-slate-600 dark:text-slate-400 mb-1">Qty Beli</label>
                    <div class="flex items-center gap-1.5">
                      <Input v-model.number="row.qty_order_beli" type="number" min="1" step="1" class="h-8 text-sm" />
                      <span class="text-xs text-slate-500 whitespace-nowrap">{{ uomOf(row.item_id)?.satuan_beli || "Pcs" }}</span>
                    </div>
                    <p
                      v-if="maxPcsOf(row.item_id) > 0"
                      class="mt-1 text-[10px]"
                      :class="isOverLimit(row) ? 'text-rose-600 dark:text-rose-400' : 'text-slate-400 dark:text-slate-500'"
                    >
                      Batas {{ formatNumber(maxPcsOf(row.item_id)) }} Pcs
                      &middot; {{ formatNumber(suggestedQtyBeli(row.item_id)) }} {{ uomOf(row.item_id)?.satuan_beli || "Pcs" }} (bisa diubah)
                      <span v-if="isOverLimit(row)">&middot; melebihi batas</span>
                    </p>
                  </div>
                  <div>
                    <label class="block text-[11px] font-semibold text-slate-600 dark:text-slate-400 mb-1">Konversi</label>
                    <p class="h-8 flex items-center text-xs text-slate-600 dark:text-slate-300">
                      &times; {{ uomOf(row.item_id)?.rasio_konversi || 1 }} = {{ formatNumber(qtyPcs(row)) }} Pcs
                    </p>
                  </div>
                  <div>
                    <label class="block text-[11px] font-semibold text-slate-600 dark:text-slate-400 mb-1">Harga / Pcs</label>
                    <p class="h-8 flex items-center font-mono text-xs text-slate-900 dark:text-slate-100">
                      Rp {{ formatNumber(priceOf(row.item_id)) }}
                      <span v-if="catalogPriceOf(row.item_id) !== null" class="ml-1 text-[10px] text-emerald-600 dark:text-emerald-400">katalog</span>
                    </p>
                  </div>
                  <div class="text-right">
                    <label class="block text-[11px] font-semibold text-slate-600 dark:text-slate-400 mb-1">Subtotal</label>
                    <p class="h-8 flex items-center justify-end font-mono font-semibold text-sm text-slate-900 dark:text-white">
                      Rp {{ formatNumber(subtotalOf(row)) }}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <p v-if="form.supplier_id && rows.length > 0" class="text-xs text-emerald-600 dark:text-emerald-400">
              Harga satuan seluruh barang pesanan disesuaikan otomatis dengan katalog harga {{ selectedSupplier?.nama_supplier }}.
            </p>
          </CardContent>
        </Card>
      </div>

      <div class="space-y-4">
        <Card class="border-slate-200 dark:border-slate-800 shadow-xs">
          <CardHeader class="pb-2">
            <CardTitle class="text-base">Ringkasan PO</CardTitle>
          </CardHeader>
          <CardContent class="space-y-3 text-sm">
            <div class="flex items-center justify-between">
              <span class="text-slate-500">Jumlah baris</span>
              <span class="font-semibold">{{ rows.length }}</span>
            </div>
            <div class="flex items-center justify-between">
              <span class="text-slate-500">Total Qty</span>
              <span class="font-semibold">{{ formatNumber(totalQtyPcs) }} Pcs</span>
            </div>
            <div class="flex items-center justify-between">
              <span class="text-slate-500">Supplier</span>
              <span class="font-semibold text-right max-w-[55%] truncate">{{ selectedSupplier?.nama_supplier || '-' }}</span>
            </div>
            <div class="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <span class="text-slate-500">Total Nilai</span>
              <span class="font-mono font-bold text-lg text-emerald-600 dark:text-emerald-400">
                Rp {{ formatNumber(grandTotal) }}
              </span>
            </div>

            <Button
              type="submit"
              :disabled="isSubmitting || loadingPo || rows.length === 0 || !form.supplier_id"
              class="w-full bg-emerald-600 hover:bg-emerald-700 text-white flex items-center justify-center gap-1.5 mt-2"
            >
              <RefreshCw v-if="isSubmitting" class="w-4 h-4 animate-spin" />
              <Save v-else class="w-4 h-4" />
              <span>{{ isEdit ? "Simpan Perubahan" : "Terbitkan PO" }}</span>
            </Button>
            <p class="text-[11px] text-slate-400 text-center">
              {{ isEdit
                ? "Perubahan hanya dapat disimpan selama PO belum memiliki penerimaan barang."
                : "PO langsung berstatus ORDERED dan siap dikirim ke supplier." }}
            </p>
          </CardContent>
        </Card>

        <Card class="border-slate-200 dark:border-slate-800 shadow-xs">
          <CardContent class="p-4 text-xs text-slate-500 space-y-1">
            <p class="font-semibold text-slate-700 dark:text-slate-300">Catatan</p>
            <p>&bull; Qty Beli diisi otomatis dari Max Kapasitas master barang dan tetap bisa diubah.</p>
            <p>&bull; Harga mengikuti katalog supplier aktif (menu 1.2).</p>
            <p>&bull; PO hanya dapat diubah selama belum ada penerimaan barang.</p>
            <p>&bull; Jika PO sudah dicetak/dikirim, cetak ulang setelah menyimpan perubahan.</p>
            <p>&bull; Penerimaan barang dicatat di menu 3.1.</p>
          </CardContent>
        </Card>
      </div>
    </form>
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, onMounted, ref, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import {
  AlertCircle,
  AlertTriangle,
  ArrowLeft,
  Boxes,
  RefreshCw,
  Save,
  Search,
  Trash2,
  Truck,
} from "lucide-vue-next";
import { toast } from "vue-sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { getMinimarketItems, type MinimarketItem } from "@/views/inventory/master/m_items/minimarketItemService";
import { getSuppliers, type Supplier } from "../../master/suppliers/supplierService";
import { getSupplierCatalogs, type SupplierCatalog } from "../../master/supplier_catalogs/supplierCatalogService";
import {
  createPurchaseOrder,
  getPurchaseOrder,
  updatePurchaseOrder,
  type PurchaseOrder,
} from "./purchaseOrderService";

interface PoRow {
  item_id: string;
  qty_order_beli: number;
  uom_id?: string | null;
}

const route = useRoute();
const router = useRouter();

const poId = computed(() => (route.params.id ? String(route.params.id) : ""));
const isEdit = computed(() => !!poId.value);

const suppliers = ref<Supplier[]>([]);
const items = ref<MinimarketItem[]>([]);
const catalogs = ref<SupplierCatalog[]>([]);
const rows = ref<PoRow[]>([]);
const itemSearch = ref("");
const isSubmitting = ref(false);
const loadingCatalogs = ref(false);
const loadingPo = ref(false);
const editingPo = ref<PurchaseOrder | null>(null);
let suppressSupplierWatcher = false;

const form = ref({
  supplier_id: "",
  tgl_estimasi_tiba: "",
  catatan: "",
});

const pageTitle = computed(() => (isEdit.value ? "Edit Purchase Order" : "Buat Purchase Order"));
const pageDescription = computed(() =>
  isEdit.value
    ? `Perbarui data PO${editingPo.value?.no_po ? ` ${editingPo.value.no_po}` : ""}. Perubahan hanya dapat disimpan selama belum ada penerimaan barang.`
    : "Pesanan pembelian manual. Daftar barang dan harga satuan diambil langsung dari katalog supplier terpilih.",
);

const supplierOptions = computed(() => {
  const options = suppliers.value.filter((supplier) => supplier.is_active);
  const selected = suppliers.value.find((supplier) => supplier.id === form.value.supplier_id);
  if (selected && !options.some((supplier) => supplier.id === selected.id)) {
    options.push(selected);
  }
  return options;
});
const selectedSupplier = computed(() => suppliers.value.find((supplier) => supplier.id === form.value.supplier_id) || null);

// Mengambil item-item yang terdaftar di katalog supplier terpilih
const catalogItems = computed(() => {
  if (!form.value.supplier_id) return [];
  return catalogs.value
    .filter((cat) => cat.is_active && cat.item)
    .map((cat) => {
      const masterItem = items.value.find((i) => i.id === cat.item_id);
      return {
        id: cat.item_id,
        nama_barang: cat.item?.nama_barang || masterItem?.nama_barang || "Tanpa Nama",
        barcode: cat.item?.barcode || masterItem?.barcode || "-",
        harga_modal: Number(cat.harga_modal) || 0,
        uom: cat.item?.uom || masterItem?.uom || null,
        rop_setting: masterItem?.rop_setting || null,
      };
    });
});

const catalogItemIdSet = computed(() => new Set(catalogItems.value.map((item) => item.id)));

function isCatalogItem(itemId: string) {
  return catalogItemIdSet.value.has(itemId);
}

// Hanya tampilkan barang katalog supplier yang belum ditambahkan ke baris PO dan sesuai pencarian
const availableItems = computed(() => {
  if (!form.value.supplier_id) return [];
  const keyword = itemSearch.value.trim().toLowerCase();
  return catalogItems.value
    .filter((item) => !rows.value.some((row) => row.item_id === item.id))
    .filter((item) =>
      !keyword ||
      [item.nama_barang, item.barcode].some((value) => String(value || "").toLowerCase().includes(keyword)),
    );
});

const catalogPriceMap = computed(() => {
  const map = new Map<string, number>();
  for (const catalog of catalogs.value) {
    if (!catalog.is_active) continue;
    map.set(catalog.item_id, Number(catalog.harga_modal) || 0);
  }
  return map;
});

const totalQtyPcs = computed(() => rows.value.reduce((acc, row) => acc + qtyPcs(row), 0));
const grandTotal = computed(() => rows.value.reduce((acc, row) => acc + subtotalOf(row), 0));

function formatNumber(value: number | string | null | undefined) {
  return Number(value || 0).toLocaleString("id-ID");
}

function itemOf(itemId: string) {
  const masterItem = items.value.find((item) => item.id === itemId);
  if (masterItem) return masterItem;

  const catalogEntry = catalogs.value.find((cat) => cat.item_id === itemId);
  if (catalogEntry?.item) {
    return {
      id: catalogEntry.item_id,
      nama_barang: catalogEntry.item.nama_barang,
      barcode: catalogEntry.item.barcode,
      harga_modal: Number(catalogEntry.harga_modal),
      uom: catalogEntry.item.uom || null,
      rop_setting: null,
      is_active: catalogEntry.is_active,
    } as unknown as MinimarketItem;
  }
  return null;
}

function uomOf(itemId: string) {
  return itemOf(itemId)?.uom || null;
}

function catalogPriceOf(itemId: string) {
  return catalogPriceMap.value.has(itemId) ? Number(catalogPriceMap.value.get(itemId)) : null;
}

function priceOf(itemId: string) {
  const catalogPrice = catalogPriceOf(itemId);
  if (catalogPrice !== null) return catalogPrice;
  return Number(itemOf(itemId)?.harga_modal || 0);
}

function conversionRatioOf(itemId: string) {
  const ratio = Number(uomOf(itemId)?.rasio_konversi || 1);
  return ratio > 0 ? ratio : 1;
}

function qtyPcs(row: PoRow) {
  return Number(row.qty_order_beli || 0) * conversionRatioOf(row.item_id);
}

function maxPcsOf(itemId: string) {
  return Number(itemOf(itemId)?.rop_setting?.max_stock_pcs || 0);
}

function suggestedQtyBeli(itemId: string) {
  const maxPcs = maxPcsOf(itemId);
  if (maxPcs <= 0) return 1;
  return Math.max(1, Math.floor(maxPcs / conversionRatioOf(itemId)));
}

function isOverLimit(row: PoRow) {
  const maxPcs = maxPcsOf(row.item_id);
  return maxPcs > 0 && qtyPcs(row) > maxPcs;
}

function subtotalOf(row: PoRow) {
  return qtyPcs(row) * priceOf(row.item_id);
}

function addItem(itemId: string, event?: Event) {
  if (!itemId) return;
  if (!rows.value.some((row) => row.item_id === itemId)) {
    rows.value.push({ item_id: itemId, qty_order_beli: suggestedQtyBeli(itemId) });
  }
  if (event?.target) (event.target as HTMLSelectElement).value = "";
  itemSearch.value = "";
}

function removeRow(index: number) {
  rows.value.splice(index, 1);
}

async function loadReferences() {
  try {
    const [supplierRows, itemRows] = await Promise.all([getSuppliers(), getMinimarketItems()]);
    suppliers.value = supplierRows;
    items.value = itemRows;
  } catch (error: any) {
    console.error("Gagal memuat referensi PO:", error);
    toast.error(error.message || "Gagal memuat supplier/barang");
  }
}

async function loadCatalogs() {
  if (!form.value.supplier_id) {
    catalogs.value = [];
    return;
  }
  loadingCatalogs.value = true;
  try {
    catalogs.value = await getSupplierCatalogs({ supplier_id: form.value.supplier_id });
  } catch (error: any) {
    console.error("Gagal memuat katalog supplier:", error);
    toast.error("Gagal memuat katalog barang supplier terpilih");
    catalogs.value = [];
  } finally {
    loadingCatalogs.value = false;
  }
}

async function loadPoForEdit() {
  if (!poId.value) return;
  loadingPo.value = true;
  try {
    const po = await getPurchaseOrder(poId.value);
    const hasReceipts = (po.goods_receipts?.length ?? 0) > 0;
    if (po.status !== "ORDERED" || hasReceipts) {
      toast.error("PO yang sudah diterima atau dibatalkan tidak dapat diubah");
      router.replace(`/purchasing/order/purchase-orders/view/${po.id}`);
      return;
    }

    editingPo.value = po;
    suppressSupplierWatcher = true;
    form.value.supplier_id = po.supplier_id;
    form.value.tgl_estimasi_tiba = po.tgl_estimasi_tiba
      ? String(po.tgl_estimasi_tiba).slice(0, 10)
      : "";
    form.value.catatan = po.catatan || "";

    await loadCatalogs();
    rows.value = (po.details || []).map((detail) => ({
      item_id: detail.item_id,
      qty_order_beli: Number(detail.qty_order_beli || 1),
      uom_id: detail.uom_id || detail.uom?.id || null,
    }));
    await nextTick();
  } catch (error: any) {
    console.error("Gagal memuat PO:", error);
    toast.error(error.message || "Gagal memuat Purchase Order");
    router.replace("/purchasing/order/purchase-orders");
  } finally {
    suppressSupplierWatcher = false;
    loadingPo.value = false;
  }
}

async function handleSubmit() {
  if (loadingPo.value) return;
  if (!form.value.supplier_id) {
    toast.error("Pilih supplier terlebih dahulu");
    return;
  }
  if (rows.value.length === 0) {
    toast.error("Tambahkan minimal satu barang");
    return;
  }
  if (rows.value.some((row) => !row.qty_order_beli || Number(row.qty_order_beli) <= 0)) {
    toast.error("Qty beli setiap barang harus lebih dari 0");
    return;
  }
  if (rows.value.some((row) => !isCatalogItem(row.item_id))) {
    toast.error("Ada barang yang tidak tersedia di katalog supplier saat ini. Hapus atau ganti barang tersebut.");
    return;
  }

  isSubmitting.value = true;
  try {
    const payload = {
      supplier_id: form.value.supplier_id,
      tgl_estimasi_tiba: form.value.tgl_estimasi_tiba || null,
      catatan: form.value.catatan.trim() || null,
      items: rows.value.map((row) => ({
        item_id: row.item_id,
        qty_order_beli: Number(row.qty_order_beli),
        uom_id: row.uom_id || uomOf(row.item_id)?.id || null,
      })),
    };

    if (isEdit.value) {
      const po = await updatePurchaseOrder(poId.value, payload);
      toast.success(`PO ${po.no_po} berhasil diperbarui`);
      router.push(`/purchasing/order/purchase-orders/view/${po.id}`);
    } else {
      const po = await createPurchaseOrder(payload);
      toast.success(`PO ${po.no_po} berhasil diterbitkan`);
      router.push(`/purchasing/order/purchase-orders/view/${po.id}`);
    }
  } catch (error: any) {
    console.error(isEdit.value ? "Gagal memperbarui PO:" : "Gagal membuat PO:", error);
    toast.error(
      error.message ||
        (isEdit.value ? "Gagal memperbarui Purchase Order" : "Gagal menerbitkan Purchase Order"),
    );
  } finally {
    isSubmitting.value = false;
  }
}

onMounted(async () => {
  await loadReferences();
  if (isEdit.value) {
    await loadPoForEdit();
  } else {
    await loadCatalogs();
  }
});

watch(
  () => form.value.supplier_id,
  async (newSupplierId, oldSupplierId) => {
    if (newSupplierId === oldSupplierId) return;
    if (suppressSupplierWatcher) return;
    await loadCatalogs();

    // Validasi item yang sudah ada di baris pesanan saat supplier berganti
    if (rows.value.length > 0) {
      if (!newSupplierId) {
        rows.value = [];
      } else {
        const validItemIds = new Set(catalogs.value.filter((c) => c.is_active).map((c) => c.item_id));
        const removedRows = rows.value.filter((row) => !validItemIds.has(row.item_id));
        if (removedRows.length > 0) {
          rows.value = rows.value.filter((row) => validItemIds.has(row.item_id));
          toast.warning(
            `${removedRows.length} barang dikeluarkan dari daftar karena tidak tersedia di katalog supplier baru.`,
          );
        }
      }
    }
  },
);
</script>

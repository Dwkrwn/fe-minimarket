<script setup lang="ts">
import { computed, onMounted, ref, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import { toast } from "vue-sonner";
import {
  CalendarRange,
  Info,
  Printer,
  RefreshCw,
  ReceiptText,
  TrendingUp,
  Wallet,
} from "lucide-vue-next";
import { ApiRequestError } from "@/lib/api";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { getShiftList, getShiftReport } from "../service";
import type { PaymentMethod, ShiftListItem, ShiftListSummary, ShiftReport } from "../types";

const route = useRoute();
const router = useRouter();

const fromDate = ref("");
const toDate = ref("");
const appliedFrom = ref("");
const appliedTo = ref("");

const shifts = ref<ShiftListItem[]>([]);
const summary = ref<ShiftListSummary | null>(null);
const listLoading = ref(false);
const listError = ref("");

const selectedShiftId = ref("");
const report = ref<ShiftReport | null>(null);
const detailLoading = ref(false);
const detailError = ref("");

const rupiah = (value: number | string | null | undefined) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(Number(value || 0));

const formatDateTime = (value?: string | null) =>
  value
    ? new Date(value).toLocaleString("id-ID", {
        dateStyle: "medium",
        timeStyle: "short",
      })
    : "-";

const formatDate = (value?: string | null) => {
  if (!value) return "-";
  const date = new Date(`${value}T00:00:00`);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString("id-ID", { dateStyle: "medium" });
};

const METODE: Array<{ value: PaymentMethod; label: string }> = [
  { value: "TUNAI", label: "Tunai" },
  { value: "QRIS", label: "QRIS" },
];

const hasAppliedRange = computed(() => Boolean(appliedFrom.value && appliedTo.value));

const isBalanced = computed(
  () => Number(report.value?.rekonsiliasi_kas.selisih_kas || 0) === 0,
);

const selisihClass = (value: number | string | null | undefined) => {
  const amount = Number(value || 0);
  if (amount === 0) return "text-emerald-600 dark:text-emerald-400";
  if (amount > 0) return "text-amber-600 dark:text-amber-400";
  return "text-rose-600 dark:text-rose-400";
};

const totalKasir = computed(() => {
  const ids = new Set(shifts.value.map((s) => s.user_id));
  return ids.size;
});

function getErrorMessage(error: unknown, fallback: string) {
  if (error instanceof ApiRequestError) return error.message;
  if (error instanceof Error) return error.message;
  return fallback;
}

async function loadShiftList() {
  if (!appliedFrom.value || !appliedTo.value) return;
  listLoading.value = true;
  listError.value = "";
  try {
    const data = await getShiftList({ from: appliedFrom.value, to: appliedTo.value });
    shifts.value = data.shifts || [];
    summary.value = data.summary || null;

    if (selectedShiftId.value) {
      const exists = shifts.value.some((s) => s.id === selectedShiftId.value);
      if (!exists) {
        // Keep selected detail if it came from deep link; just don't force it in table.
      }
    }
  } catch (error) {
    shifts.value = [];
    summary.value = null;
    listError.value = getErrorMessage(error, "Gagal memuat rekap shift");
    toast.error(listError.value);
  } finally {
    listLoading.value = false;
  }
}

async function loadReport(shiftId: string) {
  const id = String(shiftId || "").trim();
  if (!id) {
    report.value = null;
    detailError.value = "";
    return;
  }

  detailLoading.value = true;
  detailError.value = "";
  try {
    report.value = await getShiftReport(id);
  } catch (error) {
    report.value = null;
    if (error instanceof ApiRequestError) {
      if (error.statusCode === 403) {
        detailError.value =
          "Laporan shift belum dapat dibuka. Shift masih berjalan atau laporan ini milik kasir lain.";
      } else if (error.statusCode === 404) {
        detailError.value = "Shift tidak ditemukan atau sudah tidak tersedia.";
      } else {
        detailError.value = error.message;
      }
    } else {
      detailError.value = getErrorMessage(error, "Gagal memuat laporan shift");
    }
    toast.error(detailError.value);
  } finally {
    detailLoading.value = false;
  }
}

async function applyRange() {
  if (!fromDate.value || !toDate.value) {
    toast.error("Pilih tanggal dari dan tanggal sampai terlebih dahulu");
    return;
  }
  if (fromDate.value > toDate.value) {
    toast.error("Tanggal dari tidak boleh melebihi tanggal sampai");
    return;
  }
  appliedFrom.value = fromDate.value;
  appliedTo.value = toDate.value;
  await loadShiftList();
}

async function selectShift(shift: ShiftListItem) {
  selectedShiftId.value = shift.id;
  const nextQuery = { ...route.query, shift: shift.id };
  await router.replace({ query: nextQuery });
  if (!shift.can_view_report) {
    report.value = null;
    detailError.value =
      shift.status === "OPEN"
        ? "Laporan shift belum dapat dibuka karena shift masih berjalan."
        : "Laporan shift ini tidak dapat dibuka.";
    return;
  }
  await loadReport(shift.id);
}

async function reloadAll() {
  if (hasAppliedRange.value) {
    await loadShiftList();
  }
  if (selectedShiftId.value) {
    await loadReport(selectedShiftId.value);
  }
}

function printReport() {
  window.print();
}

watch(
  () => route.query.shift,
  async (value) => {
    const shiftId = String(value || "").trim();
    if (!shiftId) return;
    if (shiftId === selectedShiftId.value && report.value) return;
    selectedShiftId.value = shiftId;
    await loadReport(shiftId);
  },
);

onMounted(async () => {
  const queryShift = String(route.query.shift || "").trim();
  if (queryShift) {
    selectedShiftId.value = queryShift;
    await loadReport(queryShift);
  }
});
</script>

<template>
  <div class="space-y-6 p-1 md:p-2">
    <header class="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <span
          class="rounded-md bg-emerald-100 px-2.5 py-0.5 text-xs font-semibold text-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300"
        >
          Modul 4 : Transaksi (3.1)
        </span>
        <h1 class="mt-1 text-2xl font-bold tracking-tight text-foreground">
          Rekap & Laporan Shift
        </h1>
        <p class="text-sm text-muted-foreground">
          Pilih rentang tanggal untuk melihat rekap shift, lalu pilih shift untuk melihat detail laporan.
        </p>
      </div>

      <div class="flex items-center gap-2">
        <Button
          variant="outline"
          size="sm"
          class="rounded-xl"
          :disabled="listLoading || detailLoading || (!hasAppliedRange && !selectedShiftId)"
          @click="reloadAll"
        >
          <RefreshCw :class="['h-4 w-4', listLoading || detailLoading ? 'animate-spin' : '']" />
          Muat ulang
        </Button>
        <Button variant="outline" size="sm" class="rounded-xl" :disabled="!report" @click="printReport">
          <Printer class="h-4 w-4" />
          Cetak
        </Button>
      </div>
    </header>

    <Card class="rounded-3xl border-border/60 bg-card/85 shadow-sm">
      <CardContent class="p-5 md:p-6">
        <div class="mb-4 flex items-center gap-2">
          <CalendarRange class="h-5 w-5 text-primary" />
          <h2 class="text-sm font-semibold text-foreground">Filter Rentang Tanggal Shift</h2>
        </div>
        <div class="grid gap-3 md:grid-cols-[1fr_1fr_auto] md:items-end">
          <label class="space-y-1 text-sm">
            <span class="text-muted-foreground">Dari tanggal</span>
            <input
              v-model="fromDate"
              type="date"
              class="flex h-10 w-full rounded-xl border border-input bg-background px-3 py-2 text-sm"
            />
          </label>
          <label class="space-y-1 text-sm">
            <span class="text-muted-foreground">Sampai tanggal</span>
            <input
              v-model="toDate"
              type="date"
              class="flex h-10 w-full rounded-xl border border-input bg-background px-3 py-2 text-sm"
            />
          </label>
          <Button class="rounded-xl" :disabled="listLoading" @click="applyRange">
            Terapkan Filter
          </Button>
        </div>
        <p class="mt-3 text-xs text-muted-foreground">
          Filter berdasarkan tanggal buka shift (<code>opened_at</code>). Tidak ada batas maksimal rentang.
        </p>
      </CardContent>
    </Card>

    <Card
      v-if="!hasAppliedRange && !selectedShiftId"
      class="rounded-3xl border-border/60 bg-card/85 shadow-sm"
    >
      <CardContent class="flex flex-col items-center justify-center px-6 py-14 text-center">
        <div class="rounded-full bg-muted/70 p-4">
          <ReceiptText class="h-9 w-9 text-muted-foreground/60" />
        </div>
        <h2 class="mt-4 text-lg font-semibold text-foreground">Pilih rentang tanggal</h2>
        <p class="mt-1 max-w-md text-sm text-muted-foreground">
          Rekap shift tidak dimuat otomatis. Pilih tanggal dari dan sampai, lalu klik Terapkan Filter untuk melihat daftar shift.
        </p>
      </CardContent>
    </Card>

    <template v-if="hasAppliedRange">
      <div v-if="summary" class="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
        <Card class="rounded-2xl border-border/60 bg-card/85 shadow-sm"><CardContent class="p-4">
          <p class="text-xs text-muted-foreground">Total shift</p>
          <p class="mt-1 text-xl font-bold text-foreground">{{ summary.total_shift }}</p>
          <p class="text-[11px] text-muted-foreground">{{ summary.total_open }} open · {{ summary.total_closed }} closed</p>
        </CardContent></Card>
        <Card class="rounded-2xl border-border/60 bg-card/85 shadow-sm"><CardContent class="p-4">
          <p class="text-xs text-muted-foreground">Total kasir</p>
          <p class="mt-1 text-xl font-bold text-foreground">{{ totalKasir }}</p>
        </CardContent></Card>
        <Card class="rounded-2xl border-border/60 bg-card/85 shadow-sm"><CardContent class="p-4">
          <p class="text-xs text-muted-foreground">Total transaksi</p>
          <p class="mt-1 text-xl font-bold text-foreground">{{ summary.total_transaksi }}</p>
        </CardContent></Card>
        <Card class="rounded-2xl border-border/60 bg-card/85 shadow-sm"><CardContent class="p-4">
          <p class="text-xs text-muted-foreground">Total omzet</p>
          <p class="mt-1 text-xl font-bold text-foreground">{{ rupiah(summary.total_omzet) }}</p>
        </CardContent></Card>
        <Card class="rounded-2xl border-border/60 bg-card/85 shadow-sm"><CardContent class="p-4">
          <p class="text-xs text-muted-foreground">Total selisih kas</p>
          <p class="mt-1 text-xl font-bold" :class="selisihClass(summary.total_selisih_kas)">{{ rupiah(summary.total_selisih_kas) }}</p>
        </CardContent></Card>
      </div>

      <Card class="rounded-3xl border-border/60 bg-card/85 shadow-sm">
        <CardContent class="p-5 md:p-6">
          <div class="mb-4 flex items-center justify-between gap-3">
            <div>
              <h2 class="text-sm font-semibold text-foreground">Daftar Shift</h2>
              <p class="text-xs text-muted-foreground">
                Rentang: {{ formatDate(appliedFrom) }} - {{ formatDate(appliedTo) }}
              </p>
            </div>
            <Badge variant="outline" class="rounded-full">{{ shifts.length }} shift</Badge>
          </div>

          <div v-if="listLoading" class="space-y-2">
            <div v-for="i in 4" :key="i" class="h-12 animate-pulse rounded-xl bg-muted/60" />
          </div>

          <div
            v-else-if="listError"
            class="rounded-2xl border border-amber-200/70 bg-amber-50/60 p-4 text-sm text-amber-800 dark:border-amber-900/60 dark:bg-amber-950/20 dark:text-amber-300"
          >
            {{ listError }}
          </div>

          <div v-else-if="shifts.length === 0" class="rounded-2xl border border-dashed border-border/70 p-8 text-center text-sm text-muted-foreground">
            Tidak ada shift pada rentang tanggal yang dipilih.
          </div>

          <div v-else class="overflow-x-auto">
            <table class="w-full min-w-[900px] text-sm">
              <thead>
                <tr class="border-b border-border/60 text-left text-muted-foreground">
                  <th class="px-2 py-2 font-medium">No Shift</th>
                  <th class="px-2 py-2 font-medium">Kasir</th>
                  <th class="px-2 py-2 font-medium">Dibuka</th>
                  <th class="px-2 py-2 font-medium">Ditutup</th>
                  <th class="px-2 py-2 font-medium">Status</th>
                  <th class="px-2 py-2 font-medium text-right">Transaksi</th>
                  <th class="px-2 py-2 font-medium text-right">Omzet</th>
                  <th class="px-2 py-2 font-medium text-right">Selisih Kas</th>
                  <th class="px-2 py-2 font-medium text-right">Aksi</th>
                </tr>
              </thead>
              <tbody>
                <tr
                  v-for="shift in shifts"
                  :key="shift.id"
                  class="border-b border-border/40 transition-colors"
                  :class="selectedShiftId === shift.id ? 'bg-primary/5' : 'hover:bg-muted/30'"
                >
                  <td class="px-2 py-3 font-medium text-foreground">{{ shift.no_shift }}</td>
                  <td class="px-2 py-3">{{ shift.kasir }}</td>
                  <td class="px-2 py-3 text-muted-foreground">{{ formatDateTime(shift.opened_at) }}</td>
                  <td class="px-2 py-3 text-muted-foreground">{{ formatDateTime(shift.closed_at) }}</td>
                  <td class="px-2 py-3">
                    <Badge
                      variant="outline"
                      class="rounded-full"
                      :class="shift.status === 'CLOSED'
                        ? 'border-emerald-300/70 bg-emerald-50 text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-300'
                        : 'border-amber-300/70 bg-amber-50 text-amber-700 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-300'"
                    >
                      {{ shift.status }}
                    </Badge>
                  </td>
                  <td class="px-2 py-3 text-right">{{ shift.total_transaksi ?? "-" }}</td>
                  <td class="px-2 py-3 text-right">{{ shift.total_omzet === null ? "-" : rupiah(shift.total_omzet) }}</td>
                  <td class="px-2 py-3 text-right" :class="shift.selisih_kas === null ? 'text-muted-foreground' : selisihClass(shift.selisih_kas)">
                    {{ shift.selisih_kas === null ? "-" : rupiah(shift.selisih_kas) }}
                  </td>
                  <td class="px-2 py-3 text-right">
                    <Button size="sm" variant="outline" class="rounded-lg" @click="selectShift(shift)">
                      {{ selectedShiftId === shift.id ? "Dipilih" : "Lihat Detail" }}
                    </Button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </template>

    <div v-if="detailLoading" class="grid gap-4">
      <div class="h-36 animate-pulse rounded-2xl bg-muted/60" />
      <div class="h-64 animate-pulse rounded-2xl bg-muted/60" />
    </div>

    <Card
      v-else-if="detailError"
      class="rounded-3xl border-amber-200/70 bg-amber-50/60 shadow-sm dark:border-amber-900/60 dark:bg-amber-950/20"
    >
      <CardContent class="flex flex-col items-start gap-3 p-5 md:flex-row md:items-center md:justify-between">
        <div class="flex items-start gap-3">
          <div class="rounded-2xl bg-amber-100 p-2.5 text-amber-700 dark:bg-amber-950/50 dark:text-amber-300">
            <Info class="h-5 w-5" />
          </div>
          <div>
            <p class="font-semibold text-foreground">Detail shift belum tersedia</p>
            <p class="text-sm text-muted-foreground">{{ detailError }}</p>
          </div>
        </div>
      </CardContent>
    </Card>

    <template v-else-if="report">
      <Card class="overflow-hidden rounded-3xl border-border/60 bg-gradient-to-br from-emerald-50/80 via-card to-sky-50/80 shadow-sm dark:from-emerald-950/20 dark:via-card dark:to-sky-950/20">
        <CardContent class="p-5 md:p-6">
          <div class="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
            <div class="flex items-start gap-3">
              <div class="rounded-2xl bg-card p-3 text-emerald-600 shadow-sm dark:text-emerald-400">
                <ReceiptText class="h-6 w-6" />
              </div>
              <div>
                <p class="text-xs uppercase tracking-[0.14em] text-muted-foreground">{{ report.no_shift }}</p>
                <h2 class="text-xl font-semibold text-foreground">Detail Shift {{ report.kasir }}</h2>
                <p class="mt-1 text-sm text-muted-foreground">
                  {{ formatDateTime(report.opened_at) }} — {{ formatDateTime(report.closed_at) }}
                </p>
              </div>
            </div>
            <Badge
              variant="outline"
              class="w-fit rounded-full px-3 py-1"
              :class="report.status === 'CLOSED'
                ? 'border-emerald-300/70 bg-emerald-50 text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-300'
                : 'border-amber-300/70 bg-amber-50 text-amber-700 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-300'"
            >
              {{ report.status }}
            </Badge>
          </div>

          <div class="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <div class="rounded-2xl border border-border/60 bg-card/80 p-4">
              <p class="text-xs text-muted-foreground">Total omzet</p>
              <p class="mt-1 text-xl font-bold text-foreground">{{ rupiah(report.total_omzet) }}</p>
            </div>
            <div class="rounded-2xl border border-border/60 bg-card/80 p-4">
              <p class="text-xs text-muted-foreground">Jumlah transaksi</p>
              <p class="mt-1 text-xl font-bold text-foreground">{{ report.total_transaksi }}</p>
            </div>
            <div class="rounded-2xl border border-border/60 bg-card/80 p-4">
              <p class="text-xs text-muted-foreground">Penjualan tunai</p>
              <p class="mt-1 text-xl font-bold text-foreground">{{ rupiah(report.rekonsiliasi_kas.penjualan_tunai) }}</p>
            </div>
            <div class="rounded-2xl border border-border/60 bg-card/80 p-4">
              <p class="text-xs text-muted-foreground">Selisih kas</p>
              <p class="mt-1 text-xl font-bold" :class="selisihClass(report.rekonsiliasi_kas.selisih_kas)">
                {{ rupiah(report.rekonsiliasi_kas.selisih_kas) }}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <div class="grid gap-4 lg:grid-cols-[minmax(0,1fr)_420px]">
        <Card class="rounded-3xl border-border/60 bg-card/85 shadow-sm">
          <CardContent class="p-5 md:p-6">
            <div class="mb-4 flex items-center gap-2">
              <TrendingUp class="h-5 w-5 text-primary" />
              <h3 class="text-sm font-semibold text-foreground">Omzet per metode bayar</h3>
            </div>
            <div class="grid gap-3 sm:grid-cols-2">
              <div
                v-for="metode in METODE"
                :key="metode.value"
                class="flex items-center justify-between rounded-2xl border border-border/60 bg-muted/25 px-4 py-3"
              >
                <span class="text-sm text-muted-foreground">{{ metode.label }}</span>
                <span class="text-sm font-semibold text-foreground">
                  {{ rupiah(report.omzet_per_metode[metode.value] || 0) }}
                </span>
              </div>
            </div>
            <div class="mt-4 flex items-start gap-2 rounded-2xl border border-sky-200/70 bg-sky-50/60 p-3 text-xs text-sky-800 dark:border-sky-900/60 dark:bg-sky-950/20 dark:text-sky-300">
              <Info class="mt-0.5 h-4 w-4 shrink-0" />
              <p>Hanya transaksi berstatus COMPLETED yang dihitung. Omzet non-tunai tidak menambah ekspektasi uang fisik laci.</p>
            </div>
          </CardContent>
        </Card>

        <Card class="rounded-3xl border-border/60 bg-card/85 shadow-sm">
          <CardContent class="p-5 md:p-6">
            <div class="mb-4 flex items-center gap-2">
              <Wallet class="h-5 w-5 text-primary" />
              <h3 class="text-sm font-semibold text-foreground">Rekonsiliasi kas laci</h3>
            </div>

            <dl class="space-y-3 text-sm">
              <div class="flex items-center justify-between gap-3">
                <dt class="text-muted-foreground">Modal awal</dt>
                <dd class="font-medium text-foreground">{{ rupiah(report.rekonsiliasi_kas.modal_awal) }}</dd>
              </div>
              <div class="flex items-center justify-between gap-3">
                <dt class="text-muted-foreground">Penjualan tunai</dt>
                <dd class="font-medium text-foreground">{{ rupiah(report.rekonsiliasi_kas.penjualan_tunai) }}</dd>
              </div>
              <div class="flex items-center justify-between gap-3 border-t border-border/60 pt-3">
                <dt class="font-medium text-foreground">Ekspektasi laci</dt>
                <dd class="font-semibold text-foreground">{{ rupiah(report.rekonsiliasi_kas.ekspektasi_kas_laci) }}</dd>
              </div>
              <div class="flex items-center justify-between gap-3">
                <dt class="text-muted-foreground">Uang fisik</dt>
                <dd class="font-medium text-foreground">{{ rupiah(report.rekonsiliasi_kas.uang_fisik_laci) }}</dd>
              </div>
              <div
                class="flex items-center justify-between gap-3 rounded-2xl border p-3"
                :class="isBalanced
                  ? 'border-emerald-200/70 bg-emerald-50/60 dark:border-emerald-900/60 dark:bg-emerald-950/20'
                  : 'border-amber-200/70 bg-amber-50/60 dark:border-amber-900/60 dark:bg-amber-950/20'"
              >
                <dt class="font-semibold text-foreground">Selisih kas</dt>
                <dd class="text-base font-bold" :class="selisihClass(report.rekonsiliasi_kas.selisih_kas)">
                  {{ rupiah(report.rekonsiliasi_kas.selisih_kas) }}
                </dd>
              </div>
            </dl>

            <p class="mt-4 text-[11px] text-muted-foreground">
              Selisih = uang fisik − ekspektasi laci. Nilai positif berarti lebih kas, negatif berarti kurang kas.
            </p>
          </CardContent>
        </Card>
      </div>
    </template>

    <div v-if="report" id="shift-report-print" class="hidden print:block">
      <div style="max-width: 640px; margin: 0 auto; font-family: sans-serif; color: #111">
        <h2 style="text-align: center; margin: 0">LAPORAN PENJUALAN SHIFT</h2>
        <p style="text-align: center; margin: 4px 0 16px; font-size: 12px">
          {{ report.no_shift }} · {{ report.kasir }}
        </p>
        <p style="font-size: 12px; margin: 2px 0">Dibuka: {{ formatDateTime(report.opened_at) }}</p>
        <p style="font-size: 12px; margin: 2px 0 12px">Ditutup: {{ formatDateTime(report.closed_at) }}</p>
        <table style="width: 100%; border-collapse: collapse; font-size: 12px">
          <tbody>
            <tr><td style="padding: 4px 0">Total omzet</td><td style="padding: 4px 0; text-align: right">{{ rupiah(report.total_omzet) }}</td></tr>
            <tr><td style="padding: 4px 0">Jumlah transaksi</td><td style="padding: 4px 0; text-align: right">{{ report.total_transaksi }}</td></tr>
            <tr><td style="padding: 4px 0">Tunai</td><td style="padding: 4px 0; text-align: right">{{ rupiah(report.omzet_per_metode.TUNAI) }}</td></tr>
            <tr><td style="padding: 4px 0">QRIS</td><td style="padding: 4px 0; text-align: right">{{ rupiah(report.omzet_per_metode.QRIS) }}</td></tr>
            <tr><td style="padding: 8px 0 4px; border-top: 1px solid #999">Ekspektasi laci</td><td style="padding: 8px 0 4px; border-top: 1px solid #999; text-align: right">{{ rupiah(report.rekonsiliasi_kas.ekspektasi_kas_laci) }}</td></tr>
            <tr><td style="padding: 4px 0">Uang fisik</td><td style="padding: 4px 0; text-align: right">{{ rupiah(report.rekonsiliasi_kas.uang_fisik_laci) }}</td></tr>
            <tr><td style="padding: 4px 0; font-weight: bold">Selisih kas</td><td style="padding: 4px 0; text-align: right; font-weight: bold">{{ rupiah(report.rekonsiliasi_kas.selisih_kas) }}</td></tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<style>
@media print {
  body * {
    visibility: hidden !important;
  }
  #shift-report-print,
  #shift-report-print * {
    visibility: visible !important;
  }
  #shift-report-print {
    position: absolute;
    inset: 0;
    width: 100%;
    background: #fff;
  }
}
</style>

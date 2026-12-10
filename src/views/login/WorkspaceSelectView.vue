<script setup lang="ts">
import { computed } from "vue";
import { useRouter } from "vue-router";
import { ArrowRight, LogOut, PackageCheck, ScanLine } from "lucide-vue-next";
import { useAuthStore, type AdminWorkspaceMode } from "@/stores/auth";
import { Button } from "@/components/ui/button";

const router = useRouter();
const authStore = useAuthStore();

const userName = computed(() => authStore.user?.name || "Admin");

const selectMode = (mode: AdminWorkspaceMode) => {
  authStore.setWorkspaceMode(mode);
  router.replace("/");
};

const handleLogout = async () => {
  await authStore.logoutWithServer();
  router.replace("/login");
};
</script>

<template>
  <div class="min-h-screen bg-background text-foreground flex flex-col justify-between p-6 md:p-10">
    <header class="mx-auto flex w-full max-w-4xl items-center justify-between border-b border-border pb-4">
      <div class="flex items-center gap-3">
        <img
          src="/miniMarketLogo.png"
          alt="Mini Market"
          class="h-9 w-9 rounded-md border border-border object-contain bg-card p-1"
        />
        <div>
          <p class="text-sm font-semibold leading-none">Mini Market</p>
          <p class="mt-1 text-xs text-muted-foreground">
            Masuk sebagai <span class="font-medium text-foreground">{{ userName }}</span> (Admin)
          </p>
        </div>
      </div>

      <Button variant="ghost" size="sm" @click="handleLogout">
        <LogOut class="mr-2 h-4 w-4" />
        Keluar
      </Button>
    </header>

    <main class="mx-auto my-auto w-full max-w-4xl py-10">
      <div class="mb-8 max-w-xl">
        <p class="text-xs font-medium uppercase tracking-wider text-muted-foreground">
          Pemilihan Area Kerja
        </p>
        <h1 class="mt-2 text-2xl font-semibold tracking-tight md:text-3xl">
          Mau masuk ke bagian mana hari ini?
        </h1>
        <p class="mt-2 text-sm text-muted-foreground">
          Menu yang tampil akan disesuaikan dengan pilihan Anda hingga Anda keluar (logout).
        </p>
      </div>

      <div class="grid gap-5 md:grid-cols-2">
        <button
          type="button"
          class="group flex flex-col justify-between rounded-xl border border-border bg-card p-6 text-left transition-colors hover:border-primary/60 hover:bg-accent/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          @click="selectMode('gudang')"
        >
          <div>
            <div class="flex items-center justify-between">
              <span class="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-border bg-background text-foreground">
                <PackageCheck class="h-5 w-5" />
              </span>
              <span class="rounded-md border border-border px-2.5 py-1 text-xs font-medium text-muted-foreground">
                Pemantauan & Approval
              </span>
            </div>

            <h2 class="mt-5 text-lg font-semibold text-foreground">
              Gudang
            </h2>
            <p class="mt-1.5 text-sm leading-relaxed text-muted-foreground">
              Lihat posisi stok, kartu stok, tracking pemesanan, serta laporan pembelian tanpa perlu input harian gudang.
            </p>
          </div>

          <div class="mt-6 flex items-center text-sm font-medium text-primary">
            Buka Area Gudang
            <ArrowRight class="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </div>
        </button>

        <button
          type="button"
          class="group flex flex-col justify-between rounded-xl border border-border bg-card p-6 text-left transition-colors hover:border-primary/60 hover:bg-accent/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          @click="selectMode('kasir')"
        >
          <div>
            <div class="flex items-center justify-between">
              <span class="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-border bg-background text-foreground">
                <ScanLine class="h-5 w-5" />
              </span>
              <span class="rounded-md border border-border px-2.5 py-1 text-xs font-medium text-muted-foreground">
                Point of Sale
              </span>
            </div>

            <h2 class="mt-5 text-lg font-semibold text-foreground">
              Transaksi / Kasir
            </h2>
            <p class="mt-1.5 text-sm leading-relaxed text-muted-foreground">
              Akses mesin kasir, kelola buka dan tutup shift, serta pantau laporan penjualan toko.
            </p>
          </div>

          <div class="mt-6 flex items-center text-sm font-medium text-primary">
            Buka Area Kasir
            <ArrowRight class="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </div>
        </button>
      </div>
    </main>

    <footer class="mx-auto w-full max-w-4xl border-t border-border pt-4 text-xs text-muted-foreground">
      Untuk berpindah area kerja, silakan keluar terlebih dahulu lalu masuk kembali.
    </footer>
  </div>
</template>

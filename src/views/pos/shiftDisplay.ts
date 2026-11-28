// =============================================================================
// POS - LABEL SHIFT UNTUK TAMPILAN
// Nama kasir diambil dari relasi t_cashier_shift.user_id -> user_default.name
// yang sudah dikirim backend pada response shift. Kode no_shift tetap dipakai
// sebagai identitas unik (audit, laporan, struk), bukan sebagai label utama.
// =============================================================================

import type { PosShift } from "./types";

export function shiftKasirName(shift?: PosShift | null): string {
  const name = shift?.user?.name?.trim();
  return name || shift?.no_shift || "-";
}

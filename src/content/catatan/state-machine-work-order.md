---
title: 'State machine work order: aturan di server, bukan di tombol'
summary: 'Work order punya delapan status dan banyak transisi. Kalau aturannya hanya dijaga tombol di antarmuka, data cepat rusak — apalagi ketika teknisi bekerja dari ponsel dengan koneksi putus-nyambung.'
date: 2026-12-08
topic: 'Backend'
tags: ['Laravel', 'Domain', 'Work Order', 'Filament']
reading: 5
---

Alur work order di AssetCare terlihat sederhana di permukaan: permintaan masuk, disetujui, dijadwalkan, ditugaskan, dikerjakan, selesai. Kenyataannya ada delapan status, termasuk `On Hold` yang bisa dimasuki dari beberapa titik dan `Cancelled` yang menutup jalur lain.

Pertanyaan desainnya bukan "status apa saja yang ada", tapi "siapa yang boleh memindahkan ke mana".

## Tombol bukan penjaga

Pendekatan pertama yang biasa dilakukan: tombol "Mulai" hanya muncul kalau status `Assigned`, tombol "Selesai" hanya kalau `In Progress`. Itu berguna untuk pengalaman pengguna, tapi bukan aturan. Dua hal cepat merusaknya:

1. Dua orang membuka halaman yang sama. Yang pertama menekan "Selesai"; yang kedua masih melihat tombol "Mulai" dan menekannya. Status melompat mundur.
2. Teknisi di lapangan kehilangan sinyal, menekan tombol dua kali, lalu request pertama baru tiba setelah yang kedua.

Jadi tombol tetap disembunyikan, tetapi keputusan ada di server.

## Satu tempat untuk transisi

Setiap perpindahan status melewati service layer yang memetakan transisi yang sah. Kalau pasangan status tidak ada di peta, request ditolak — bukan diabaikan diam-diam.

```php
public function transition(WorkOrder $wo, WorkOrderStatus $to, User $actor): WorkOrder
{
    $from = $wo->status;

    if (! in_array($to, WorkOrderStatus::allowedFrom($from), true)) {
        throw new InvalidWorkOrderTransitionException($from, $to);
    }

    DB::transaction(function () use ($wo, $from, $to, $actor) {
        $wo->status = $to;
        $wo->save();

        $wo->statusHistories()->create([
            'from' => $from,
            'to' => $to,
            'changed_by' => $actor->id,
            'changed_at' => now(),
        ]);
    });

    return $wo;
}
```

Peta transisinya didefinisikan di enum, jadi orang yang mencari aturannya menemukannya di satu berkas — bukan tersebar di controller, policy, dan komponen panel.

```php
public static function allowedFrom(self $status): array
{
    return match ($status) {
        self::Requested => [self::Approved, self::Cancelled],
        self::Approved => [self::Scheduled, self::Cancelled],
        self::Scheduled => [self::Assigned, self::OnHold, self::Cancelled],
        self::Assigned => [self::InProgress, self::OnHold, self::Cancelled],
        self::InProgress => [self::InProgress, self::OnHold, self::Completed],
        self::OnHold => [self::InProgress, self::Cancelled],
        self::Completed, self::Cancelled => [],
    };
}
```

Perhatikan `InProgress => [InProgress]`: transisi ke status yang sama diizinkan sebagai penyimpanan progres (checklist, foto, timer) tanpa tercatat sebagai perubahan status. Kalau tidak, setiap simpan progres akan memicu exception.

## Efek samping melekat pada transisi, bukan pada tombol

Saat WO menjadi `Completed`, beberapa hal harus terjadi: draft service report dibuat, waktu kerja ditutup, dan permintaan stok suku cadang ditandai. Kalau logika ini ditaruh di handler tombol, setiap jalur baru — misalnya tombol "Selesaikan" di halaman daftar — harus mengulang semuanya.

Karena itu efek samping melekat pada transisi di service layer. Halaman admin dan aplikasi teknisi sama-sama memanggil method yang sama. Yang berbeda hanya tampilan.

## Kenapa harus transaksi

Transisi status dan riwayatnya harus tersimpan bersama. Kalau `save()` berhasil tetapi penulisan riwayat gagal, work order memiliki status yang tidak punya jejak siapa yang mengubahnya. `DB::transaction` menutup celah ini, dan untuk mutasi stok dari suku cadang, buku besar `inventory_transactions` ditulis di transaksi yang sama.

## Tes yang menangkap regresi

Tes yang berguna di sini adalah tes negatif — memastikan transisi yang salah memang ditolak:

```php
it('menolak lompatan dari Requested langsung ke Completed', function () {
    $wo = WorkOrder::factory()->create(['status' => WorkOrderStatus::Requested]);

    expect(fn () => app(WorkOrderService::class)->transition($wo, WorkOrderStatus::Completed, $actor))
        ->toThrow(InvalidWorkOrderTransitionException::class);

    expect($wo->fresh()->status)->toBe(WorkOrderStatus::Requested);
});
```

Contoh ini memeriksa bahwa status tidak berubah setelah transisi ditolak. AssetCare memiliki 22 berkas tes untuk berbagai fitur. Jumlah berkas tidak menunjukkan berapa tes yang lulus.

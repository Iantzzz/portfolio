---
title: 'Tiga lapis yang membuat multi-tenant tidak bocor'
summary: 'Isolasi data antar-organisasi tidak cukup dijaga di query. Di AssetCare, lapisan model, policy, dan pengujian bekerja bersama — dan penomoran dokumen juga harus per tenant.'
date: 2026-12-20
topic: 'Arsitektur'
tags: ['Laravel', 'Multi-tenant', 'PostgreSQL', 'Testing']
reading: 6
---

Aplikasi multi-tenant punya satu jenis bug yang mahal: organisasi A melihat data organisasi B. Sekali terjadi, kepercayaan pelanggan hilang. Yang membuatnya berbahaya, bug ini jarang muncul dari satu kesalahan besar — biasanya dari satu query yang lupa menambahkan `where organization_id`.

Di AssetCare, ada banyak tempat yang bisa lupa: daftar work order, pencarian aset, laporan, ekspor, endpoint scan QR. Menambal satu per satu tidak realistis. Jadi isolasinya diletakkan di lapisan yang tidak bisa dilewati.

## Lapis pertama: global scope di model

Setiap tabel yang dimiliki organisasi memakai trait yang mendaftarkan global scope. Begitu pengguna terautentikasi, scope itu menambahkan filter `organization_id` ke setiap query model — termasuk yang dipanggil dari relasi, `find()`, dan pagination.

```php
trait BelongsToOrganization
{
    protected static function bootBelongsToOrganization(): void
    {
        static::addGlobalScope('organization', function (Builder $query) {
            if ($orgId = app(TenantContext::class)->id()) {
                $query->where($query->qualifyColumn('organization_id'), $orgId);
            }
        });

        static::creating(function (Model $model) {
            $model->organization_id ??= app(TenantContext::class)->id();
        });
    }
}
```

Konsekuensinya: query baru otomatis aman, bukan otomatis rawan. Membuat fitur jadi lebih murah karena developer tidak perlu ingat.

Ada dua pengecualian yang harus ditangani secara sadar. Pertama, panel super admin yang lintas organisasi memakai `withoutGlobalScope('organization')` di tempat yang sempit dan eksplisit. Kedua, endpoint publik seperti `/a/{token}` — halaman scan aset — tidak punya pengguna terautentikasi, jadi scope no-op. Di sana token UUID pada aset menjadi kunci akses, dan yang dikembalikan hanya field yang memang publik.

## Lapis kedua: policy per peran

Isolasi tenant menjawab "organisasi mana". Ia tidak menjawab "boleh melakukan apa". Tujuh peran — dari Super Admin sampai Viewer — tidak bisa diwakili satu flag.

Policy memeriksa dua hal sekaligus: apakah pengguna berada di organisasi yang sama dengan objeknya, dan apakah perannya punya izin untuk aksi itu.

```php
public function update(User $user, WorkOrder $workOrder): bool
{
    return $user->organization_id === $workOrder->organization_id
        && $user->can('work-orders.update');
}
```

Pemeriksaan ini penting karena global scope hanya memfilter query — objek yang sudah diambil sebelum scope aktif, atau yang dikirim lewat route binding, tetap harus diverifikasi.

## Lapis ketiga: tes yang menjalankan niat itu

Dua lapis di atas hanya bernilai kalau ada tes yang gagal saat isolasi rusak. Skenario yang diuji, semuanya dengan dua organisasi di database yang sama:

- pengguna organisasi B membuka daftar work order A — hasilnya kosong, bukan 403;
- pengguna organisasi B membuka detail WO milik A lewat URL langsung — 404;
- pengguna dengan peran Viewer mencoba mengubah status WO — 403;
- super admin yang memakai panel lintas organisasi masih melihat semua data;
- pembuatan model tanpa `organization_id` terisi otomatis dari konteks tenant.

Tes berbentuk larangan (harus kosong, harus 404) lebih berguna daripada tes yang hanya membuktikan fitur berjalan untuk satu organisasi. Satu organisasi di database tes tidak pernah membuktikan isolasi.

## Jebakan yang sering terlewat: penomoran dokumen

Isolasi data biasanya selesai di situ. Tapi nomor dokumen — `CUS-0001`, `AST-0001`, `WO-202701-0001` — adalah bagian dari data yang tidak boleh berbagi ruang antar-organisasi. Kalau urutannya global, pelanggan kedua tidak akan mulai dari 0001, dan jumlah pelanggan organisasi lain bocor lewat nomor.

Karena itu ada tabel urutan per organisasi, diperbarui di dalam transaksi yang sama dengan pembuatan dokumen:

```php
DB::transaction(function () use ($org, $prefix) {
    $row = DocumentSequence::lockForUpdate()
        ->where('organization_id', $org)
        ->where('key', $prefix)
        ->firstOrNew(['organization_id' => $org, 'key' => $prefix]);

    $row->value = ($row->value ?? 0) + 1;
    $row->save();
    // ... tugaskan nomor $prefix . '-' . str_pad($row->value, 4, '0', STR_PAD_LEFT)
});
```

`lockForUpdate()` sudah cukup untuk beban satu baris per organisasi; kalau perlu, indeks unik gabungan `(organization_id, key, value)` menjadi kunci terakhir.

## Yang saya ambil dari proyek ini

Isolasi tenant cocok diletakkan di lapisan yang tidak bisa dilewati — global scope, policy, dan tes yang mencoba jalur undangan yang salah. Aturan yang hanya ada di antarmuka atau di ingatan developer akan hilang seiring waktu. Di AssetCare angka yang dipegang adalah 22 berkas tes dan 24 model yang semuanya melewati lapis yang sama.

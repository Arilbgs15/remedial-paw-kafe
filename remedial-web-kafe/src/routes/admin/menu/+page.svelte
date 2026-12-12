<script lang="ts">
  import { onMount } from "svelte";
  import {
    listMenu,
    createMenu,
    updateMenu,
    deleteMenu,
    ApiError,
    type Menu,
    type KategoriMenu,
  } from "#lib/api.ts";

  let daftarMenu = $state<Menu[]>([]);
  let memuat = $state(true);
  let mengirim = $state(false);
  let pesan = $state("");
  let isError = $state(false);
  let galatField = $state<{ field: string; message: string }[]>([]);

  let editId = $state<number | null>(null);
  let nama = $state("");
  let kategori = $state<KategoriMenu>("Kopi");
  let harga = $state(15000);
  let stok = $state(10);

  async function muat() {
    memuat = true;
    try {
      daftarMenu = await listMenu();
    } catch (e) {
      isError = true;
      pesan = e instanceof ApiError ? e.message : "Gagal memuat daftar menu.";
    } finally {
      memuat = false;
    }
  }

  onMount(muat);

  function resetForm() {
    editId = null;
    nama = "";
    kategori = "Kopi";
    harga = 15000;
    stok = 10;
    galatField = [];
  }

  function mulaiEdit(item: Menu) {
    editId = item.id;
    nama = item.nama;
    kategori = item.kategori;
    harga = item.harga;
    stok = item.stok;
    pesan = "";
    isError = false;
    galatField = [];
  }

  async function simpan(event: SubmitEvent) {
    event.preventDefault();
    mengirim = true;
    pesan = "";
    isError = false;
    galatField = [];

    const payload = {
      nama,
      kategori,
      harga: Number(harga),
      stok: Number(stok),
    };

    try {
      if (editId !== null) {
        await updateMenu(editId, payload);
        pesan = "Menu berhasil diperbarui.";
      } else {
        await createMenu(payload);
        pesan = "Menu baru berhasil ditambahkan.";
      }
      resetForm();
      await muat();
    } catch (e) {
      isError = true;
      if (e instanceof ApiError) {
        pesan = e.message;
        galatField = e.errors;
      } else {
        pesan = "Terjadi kesalahan tak terduga.";
      }
    } finally {
      mengirim = false;
    }
  }

  async function hapus(id: number) {
    if (!confirm("Yakin ingin menghapus menu ini?")) return;
    pesan = "";
    isError = false;
    try {
      await deleteMenu(id);
      if (editId === id) resetForm();
      pesan = "Menu berhasil dihapus.";
      await muat();
    } catch (e) {
      isError = true;
      pesan = e instanceof ApiError ? e.message : "Gagal menghapus menu.";
    }
  }
</script>

<div class="admin-grid">
  <section class="panel form-panel">
    <h2>{editId !== null ? `Edit Menu #${editId}` : "Tambah Menu"}</h2>

    <form onsubmit={simpan} novalidate class="form-menu">
      <label>
        Nama Menu
        <input
          type="text"
          bind:value={nama}
          placeholder="Contoh: Es Kopi Susu"
        />
      </label>

      <label>
        Kategori
        <select bind:value={kategori}>
          <option value="Kopi">Kopi</option>
          <option value="Non-Kopi">Non-Kopi</option>
          <option value="Makanan">Makanan</option>
        </select>
      </label>

      <div class="row-2">
        <label>
          Harga (Rp)
          <input type="number" bind:value={harga} />
        </label>

        <label>
          Stok
          <input type="number" bind:value={stok} />
        </label>
      </div>

      <div class="aksi-form">
        <button type="submit" class="btn-primary" disabled={mengirim}>
          {#if mengirim}
            Menyimpan...
          {:else if editId !== null}
            Simpan Perubahan
          {:else}
            Tambah Menu
          {/if}
        </button>

        {#if editId !== null}
          <button type="button" class="btn-ghost" onclick={resetForm}>
            Batal
          </button>
        {/if}
      </div>
    </form>

    {#if pesan}
      <p class="pesan" class:is-error={isError}>{pesan}</p>
    {/if}

    {#if galatField.length > 0}
      <ul class="galat">
        {#each galatField as g (g.field + g.message)}
          <li><strong>{g.field}</strong>: {g.message}</li>
        {/each}
      </ul>
    {/if}
  </section>

  <section class="panel table-panel">
    <div class="panel-head">
      <h2>Daftar Menu</h2>
      <span class="count">{daftarMenu.length} item</span>
    </div>

    {#if memuat}
      <p class="muted">Memuat data menu...</p>
    {:else if daftarMenu.length === 0}
      <p class="muted">Belum ada menu di database.</p>
    {:else}
      <div class="table-wrap">
        <table class="tabel-menu">
          <thead>
            <tr>
              <th>Menu</th>
              <th>Harga</th>
              <th>Stok</th>
              <th class="right">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {#each daftarMenu as item (item.id)}
              <tr class:editing={editId === item.id}>
                <td>
                  <div class="item-name">{item.nama}</div>
                  <div class="item-cat">{item.kategori}</div>
                </td>
                <td class="nowrap">Rp {item.harga.toLocaleString("id-ID")}</td>
                <td>
                  <span class="stok-tag" class:habis={item.stok === 0}>
                    {item.stok}
                  </span>
                </td>
                <td class="aksi-kolom">
                  <button class="btn-sm" onclick={() => mulaiEdit(item)}>
                    Edit
                  </button>
                  <button class="btn-sm danger" onclick={() => hapus(item.id)}>
                    Hapus
                  </button>
                </td>
              </tr>
            {/each}
          </tbody>
        </table>
      </div>
    {/if}
  </section>
</div>

<style>
  .admin-grid {
    display: grid;
    grid-template-columns: minmax(280px, 340px) 1fr;
    gap: 1.25rem;
    align-items: start;
  }

  @media (max-width: 820px) {
    .admin-grid {
      grid-template-columns: 1fr;
    }
  }

  .panel {
    background: #ffffff;
    border: 1px solid #e7ddd0;
    border-radius: 14px;
    padding: 1.35rem;
  }

  h2 {
    margin: 0 0 1rem;
    font-size: 1.15rem;
    color: #2b1a10;
  }

  .panel-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 1rem;
  }

  .panel-head h2 {
    margin: 0;
  }

  .count {
    font-size: 0.82rem;
    font-weight: 600;
    background: #f5ece2;
    color: #5c3a24;
    padding: 0.25rem 0.65rem;
    border-radius: 999px;
  }

  .form-menu {
    display: flex;
    flex-direction: column;
    gap: 0.9rem;
  }

  label {
    display: flex;
    flex-direction: column;
    gap: 0.3rem;
    font-size: 0.86rem;
    font-weight: 600;
    color: #3b2214;
  }

  input,
  select {
    width: 100%;
    padding: 0.62rem 0.8rem;
    border: 1px solid #dfd3c3;
    border-radius: 9px;
    font-size: 0.94rem;
    background: #ffffff;
  }

  .row-2 {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 0.75rem;
  }

  .aksi-form {
    display: flex;
    gap: 0.6rem;
    margin-top: 0.25rem;
  }

  .btn-primary {
    flex: 1;
    padding: 0.68rem 1rem;
    border: none;
    border-radius: 9px;
    background: #2b1a10;
    color: #ffffff;
    font-weight: 600;
    cursor: pointer;
  }

  .btn-primary:hover:not(:disabled) {
    background: #4a2c1d;
  }

  .btn-ghost {
    padding: 0.68rem 1rem;
    border: 1px solid #dfd3c3;
    border-radius: 9px;
    background: #ffffff;
    color: #3b2214;
    font-weight: 600;
    cursor: pointer;
  }

  .pesan {
    margin: 1rem 0 0;
    padding: 0.65rem 0.85rem;
    border-radius: 9px;
    font-size: 0.88rem;
    background: #e9f6ee;
    color: #1f6b3b;
  }

  .pesan.is-error {
    background: #fdecec;
    color: #a62b2b;
  }

  .galat {
    margin: 0.6rem 0 0;
    padding: 0.65rem 1rem 0.65rem 1.7rem;
    border-radius: 9px;
    background: #fff5f5;
    border: 1px solid #f4c7c7;
    color: #9e2424;
    font-size: 0.85rem;
  }

  .table-wrap {
    overflow-x: auto;
  }

  .tabel-menu {
    width: 100%;
    border-collapse: collapse;
    font-size: 0.92rem;
  }

  .tabel-menu th,
  .tabel-menu td {
    padding: 0.75rem 0.6rem;
    border-bottom: 1px solid #efe7dc;
    text-align: left;
  }

  .tabel-menu th {
    font-size: 0.78rem;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    color: #7a6456;
  }

  .tabel-menu tr.editing {
    background: #fdf8f0;
  }

  .item-name {
    font-weight: 600;
    color: #2b1a10;
  }

  .item-cat {
    font-size: 0.78rem;
    color: #7a6456;
  }

  .nowrap {
    white-space: nowrap;
  }

  .stok-tag {
    display: inline-block;
    min-width: 2rem;
    text-align: center;
    padding: 0.2rem 0.5rem;
    border-radius: 999px;
    font-weight: 600;
    font-size: 0.82rem;
    background: #e9f6ee;
    color: #1f6b3b;
  }

  .stok-tag.habis {
    background: #fdecec;
    color: #a62b2b;
  }

  .right {
    text-align: right !important;
  }

  .aksi-kolom {
    white-space: nowrap;
    text-align: right !important;
  }

  .btn-sm {
    padding: 0.35rem 0.7rem;
    border-radius: 7px;
    border: 1px solid #dfd3c3;
    background: #ffffff;
    color: #3b2214;
    font-size: 0.82rem;
    font-weight: 600;
    cursor: pointer;
    margin-left: 0.35rem;
  }

  .btn-sm:hover {
    background: #f5ece2;
  }

  .btn-sm.danger {
    color: #a62b2b;
    border-color: #f1c4c4;
  }

  .btn-sm.danger:hover {
    background: #fdecec;
  }

  .muted {
    color: #7a6456;
    font-size: 0.92rem;
  }
</style>
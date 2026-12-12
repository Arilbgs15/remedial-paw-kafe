<script lang="ts">
  import MenuCard from "#lib/MenuCard.svelte";

  let { data } = $props();

  let kataKunci = $state("");
  let kategoriDipilih = $state("Semua");

  const menuTersaring = $derived(
    data.menu.filter((item) => {
      const cocokNama = item.nama
        .toLowerCase()
        .includes(kataKunci.trim().toLowerCase());
      const cocokKategori =
        kategoriDipilih === "Semua" || item.kategori === kategoriDipilih;
      return cocokNama && cocokKategori;
    })
  );
</script>

<div class="page-head">
  <div>
    <h1>Katalog Menu</h1>
    <p class="subtitle">Pilihan sajian kafe yang diperbarui langsung dari dapur.</p>
  </div>

  <span class="status-pill" class:online={data.dariApi} class:offline={!data.dariApi}>
    {data.dariApi ? "Terhubung ke API" : "Mode Offline (Data Cadangan)"}
  </span>
</div>

<div class="filter-bar">
  <input
    type="text"
    bind:value={kataKunci}
    placeholder="Cari nama menu..."
  />
  <select bind:value={kategoriDipilih}>
    <option value="Semua">Semua Kategori</option>
    <option value="Kopi">Kopi</option>
    <option value="Non-Kopi">Non-Kopi</option>
    <option value="Makanan">Makanan</option>
  </select>
</div>

<p class="meta">Menampilkan <strong>{menuTersaring.length}</strong> menu</p>

{#if menuTersaring.length === 0}
  <div class="empty-state">
    <p>Tidak ada menu yang cocok dengan pencarianmu.</p>
  </div>
{:else}
  <div class="grid-menu">
    {#each menuTersaring as menu (menu.id)}
      <MenuCard {menu} />
    {/each}
  </div>
{/if}

<style>
  .page-head {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 1rem;
    flex-wrap: wrap;
    margin-bottom: 1.25rem;
  }

  h1 {
    margin: 0;
    font-size: 1.75rem;
    color: #2b1a10;
  }

  .subtitle {
    margin: 0.25rem 0 0;
    color: #6b5546;
    font-size: 0.94rem;
  }

  .status-pill {
    font-size: 0.82rem;
    font-weight: 600;
    padding: 0.35rem 0.8rem;
    border-radius: 999px;
    border: 1px solid transparent;
  }

  .status-pill.online {
    background: #e9f6ee;
    color: #1f6b3b;
    border-color: #bfe4cd;
  }

  .status-pill.offline {
    background: #fff4e0;
    color: #8a5600;
    border-color: #f2d49b;
  }

  .filter-bar {
    display: flex;
    gap: 0.75rem;
    flex-wrap: wrap;
    margin-bottom: 1rem;
  }

  .filter-bar input {
    flex: 1 1 260px;
    padding: 0.65rem 0.9rem;
    border: 1px solid #dfd3c3;
    border-radius: 10px;
    background: #ffffff;
    font-size: 0.95rem;
  }

  .filter-bar select {
    min-width: 190px;
    padding: 0.65rem 0.9rem;
    border: 1px solid #dfd3c3;
    border-radius: 10px;
    background: #ffffff;
    font-size: 0.95rem;
  }

  .meta {
    margin: 0 0 1rem;
    font-size: 0.9rem;
    color: #6b5546;
  }

  .grid-menu {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
    gap: 1rem;
  }

  .empty-state {
    background: #ffffff;
    border: 1px dashed #d8c8b6;
    border-radius: 14px;
    padding: 2rem;
    text-align: center;
    color: #6b5546;
  }
</style>
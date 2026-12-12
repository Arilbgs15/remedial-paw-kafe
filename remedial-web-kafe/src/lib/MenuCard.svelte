<script lang="ts">
  import type { Menu } from "#lib/api.ts";

  let { menu }: { menu: Menu } = $props();
  const tersedia = $derived(menu.stok > 0);
</script>

<article class="kartu-menu" class:tersedia class:habis={!tersedia}>
  <div class="atas">
    <span class="kategori">{menu.kategori}</span>
    <span class="badge">
      <span class="indikator"></span>
      {tersedia ? `Stok ${menu.stok}` : "Habis"}
    </span>
  </div>

  <h3>{menu.nama}</h3>

  <div class="bawah">
    <p class="harga">Rp {menu.harga.toLocaleString("id-ID")}</p>
    <span class="ket">{tersedia ? "Tersedia" : "Kosong"}</span>
  </div>
</article>

<style>
  .kartu-menu {
    background: #ffffff;
    border: 1px solid #e7ddd0;
    border-radius: 14px;
    padding: 1.15rem 1.25rem;
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
    box-shadow: 0 2px 8px rgba(45, 27, 16, 0.04);
    transition: transform 0.15s ease, box-shadow 0.15s ease;
  }

  .kartu-menu:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 16px rgba(45, 27, 16, 0.08);
  }

  .kartu-menu.habis {
    background: #faf7f4;
    opacity: 0.78;
  }

  .atas,
  .bawah {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.5rem;
  }

  .kategori {
    font-size: 0.72rem;
    font-weight: 700;
    letter-spacing: 0.05em;
    text-transform: uppercase;
    color: #7c5840;
    background: #f5ece2;
    padding: 0.25rem 0.6rem;
    border-radius: 999px;
  }

  .badge {
    display: inline-flex;
    align-items: center;
    gap: 0.35rem;
    font-size: 0.78rem;
    font-weight: 600;
    padding: 0.22rem 0.6rem;
    border-radius: 999px;
  }

  .kartu-menu.tersedia .badge {
    background: #e9f6ee;
    color: #1f6b3b;
  }

  .kartu-menu.habis .badge {
    background: #fdecec;
    color: #a62b2b;
  }

  .indikator {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: currentColor;
  }

  h3 {
    margin: 0.15rem 0;
    font-size: 1.08rem;
    color: #2b1a10;
  }

  .kartu-menu.habis h3 {
    color: #7a6b61;
  }

  .harga {
    margin: 0;
    font-weight: 700;
    font-size: 1rem;
    color: #4a2c1d;
  }

  .ket {
    font-size: 0.8rem;
    color: #7a6b61;
  }
</style>
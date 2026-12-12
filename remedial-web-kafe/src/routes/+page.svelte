<section class="hero">
  <span class="eyebrow">Specialty Coffee &amp; Kitchen</span>
  <h1>Sajian Harian &amp; Manajemen Stok Kafe</h1>
  <p class="lead">
    Jelajahi kurasi kopi, minuman non-kopi, dan camilan segar kami secara
    real-time, atau kelola ketersediaan stok langsung melalui panel admin.
  </p>

  <div class="hero-actions">
    <a href="/menu" class="btn-primary">Lihat Katalog Menu</a>
    <a href="/admin/menu" class="btn-secondary">Panel Admin</a>
  </div>
</section>

<style>
  .hero {
    background: #ffffff;
    border: 1px solid #e7ddd0;
    border-radius: 18px;
    padding: 3rem 2.25rem;
    margin-top: 1rem;
    box-shadow: 0 4px 18px rgba(45, 27, 16, 0.05);
  }

  .eyebrow {
    display: inline-block;
    font-size: 0.78rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    color: #7c5840;
    background: #f5ece2;
    padding: 0.3rem 0.75rem;
    border-radius: 999px;
  }

  h1 {
    margin: 1rem 0 0.75rem;
    font-size: clamp(1.8rem, 4vw, 2.5rem);
    line-height: 1.2;
    color: #2b1a10;
    max-width: 680px;
  }

  .lead {
    margin: 0 0 1.75rem;
    font-size: 1.02rem;
    color: #5c4638;
    max-width: 600px;
  }

  .hero-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 0.85rem;
  }

  .btn-primary,
  .btn-secondary {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 0.72rem 1.35rem;
    border-radius: 10px;
    font-weight: 600;
    font-size: 0.95rem;
  }

  .btn-primary {
    background: #3b2214;
    color: #ffffff;
  }

  .btn-primary:hover {
    background: #563420;
  }

  .btn-secondary {
    background: #f5ece2;
    color: #3b2214;
    border: 1px solid #e0d1c0;
  }

  .btn-secondary:hover {
    background: #eadcc9;
  }
</style>
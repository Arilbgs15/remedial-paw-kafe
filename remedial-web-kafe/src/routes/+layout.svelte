<script lang="ts">
  import type { Snippet } from "svelte";
  import { sesi } from "#lib/auth.svelte.ts";

  let { children }: { children: Snippet } = $props();
</script>

<header class="navbar">
  <div class="nav-inner">
    <a href="/" class="brand">
      <span class="dot"></span>
      Kafe Kampus
    </a>

    <nav class="nav-links">
      <a href="/">Beranda</a>
      <a href="/menu">Katalog Menu</a>
      <a href="/admin/menu">Admin</a>
      {#if !sesi.token}
        <a href="/login" class="nav-cta">Masuk</a>
      {/if}
    </nav>
  </div>
</header>

<main class="container">
  {@render children()}
</main>

<style>
  :global(*) {
    box-sizing: border-box;
  }

  :global(body) {
    margin: 0;
    font-family: "Segoe UI", system-ui, -apple-system, sans-serif;
    background-color: #f7f3ed;
    color: #261810;
    line-height: 1.5;
  }

  :global(a) {
    color: inherit;
    text-decoration: none;
  }

  .navbar {
    background: #ffffff;
    border-bottom: 1px solid #e7ddd0;
    position: sticky;
    top: 0;
    z-index: 20;
  }

  .nav-inner {
    max-width: 1080px;
    margin: 0 auto;
    padding: 0.9rem 1.25rem;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    flex-wrap: wrap;
  }

  .brand {
    display: inline-flex;
    align-items: center;
    gap: 0.55rem;
    font-weight: 800;
    font-size: 1.08rem;
    color: #3b2214;
  }

  .dot {
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: #6f4e37;
  }

  .nav-links {
    display: flex;
    align-items: center;
    gap: 1.15rem;
    font-size: 0.94rem;
    font-weight: 500;
    color: #5c4638;
  }

  .nav-links a:hover {
    color: #2b1a10;
  }

  .nav-cta {
    background: #2b1a10;
    color: #ffffff !important;
    padding: 0.45rem 0.95rem;
    border-radius: 8px;
    font-weight: 600;
  }

  .nav-cta:hover {
    background: #4a2c1d;
  }

  .container {
    max-width: 1080px;
    margin: 0 auto;
    padding: 2rem 1.25rem 3rem;
  }
</style>
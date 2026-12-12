<script lang="ts">
  import type { Snippet } from "svelte";
  import { goto } from "$app/navigation";
  import { sesi, logout } from "#lib/auth.svelte.ts";

  let { children }: { children: Snippet } = $props();

  $effect(() => {
    if (!sesi.token) {
      goto("/login");
    }
  });
</script>

{#if sesi.token}
  <div class="admin-bar">
    <div class="admin-info">
      <span class="admin-title">Dashboard Admin</span>
      <span class="user-pill">{sesi.user?.email ?? "Admin"}</span>
    </div>
    <button class="btn-logout" onclick={logout}>Keluar</button>
  </div>

  {@render children()}
{:else}
  <p class="redirect-msg">Mengalihkan ke halaman login...</p>
{/if}

<style>
  .admin-bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    flex-wrap: wrap;
    background: #ffffff;
    border: 1px solid #e7ddd0;
    border-radius: 14px;
    padding: 0.85rem 1.2rem;
    margin-bottom: 1.25rem;
  }

  .admin-info {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    flex-wrap: wrap;
  }

  .admin-title {
    font-weight: 700;
    color: #2b1a10;
  }

  .user-pill {
    font-size: 0.82rem;
    background: #f5ece2;
    color: #5c3a24;
    padding: 0.25rem 0.65rem;
    border-radius: 999px;
    font-weight: 600;
  }

  .btn-logout {
    padding: 0.48rem 0.95rem;
    border: 1px solid #dfd3c3;
    border-radius: 8px;
    background: #ffffff;
    color: #3b2214;
    font-weight: 600;
    cursor: pointer;
  }

  .btn-logout:hover {
    background: #fdecec;
    border-color: #f1bcbc;
    color: #a62b2b;
  }

  .redirect-msg {
    text-align: center;
    color: #6b5546;
    padding: 2rem;
  }
</style>
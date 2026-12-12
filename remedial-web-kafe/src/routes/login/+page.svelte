<script lang="ts">
  import { goto } from "$app/navigation";
  import { simpanSesi } from "#lib/auth.svelte.ts";

  const API_URL = import.meta.env.VITE_API_URL || "http://localhost:4000/api";

  let email = $state("");
  let password = $state("");
  let pesan = $state("");
  let mengirim = $state(false);

  async function kirim(event: SubmitEvent) {
    event.preventDefault();
    pesan = "";
    mengirim = true;

    try {
      const respons = await fetch(`${API_URL}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const isi = await respons.json();
      if (!respons.ok || !isi.success) {
        pesan = isi.message ?? "Login gagal.";
        return;
      }

      simpanSesi(isi.data.token, { email: isi.data.user?.email ?? email });
      goto("/admin/menu");
    } catch {
      pesan = "Tidak dapat terhubung ke server API.";
    } finally {
      mengirim = false;
    }
  }
</script>

<div class="auth-wrap">
  <div class="auth-card">
    <div class="auth-head">
      <h1>Masuk Admin</h1>
      <p>Gunakan akun kasir atau pengelola untuk mengatur menu &amp; stok.</p>
    </div>

    <form onsubmit={kirim} class="form-login">
      <label>
        Email
        <input
          type="email"
          bind:value={email}
          placeholder="admin@kafe.com"
          required
        />
      </label>

      <label>
        Password
        <input
          type="password"
          bind:value={password}
          placeholder="••••••••"
          required
        />
      </label>

      <button type="submit" class="btn-submit" disabled={mengirim}>
        {mengirim ? "Memproses..." : "Masuk ke Dashboard"}
      </button>
    </form>

    {#if pesan}
      <p class="galat">{pesan}</p>
    {/if}
  </div>
</div>

<style>
  .auth-wrap {
    display: flex;
    justify-content: center;
    padding: 2rem 0;
  }

  .auth-card {
    width: 100%;
    max-width: 420px;
    background: #ffffff;
    border: 1px solid #e7ddd0;
    border-radius: 16px;
    padding: 2rem;
    box-shadow: 0 6px 20px rgba(45, 27, 16, 0.06);
  }

  .auth-head h1 {
    margin: 0;
    font-size: 1.5rem;
    color: #2b1a10;
  }

  .auth-head p {
    margin: 0.35rem 0 1.4rem;
    font-size: 0.9rem;
    color: #6b5546;
  }

  .form-login {
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }

  label {
    display: flex;
    flex-direction: column;
    gap: 0.35rem;
    font-size: 0.88rem;
    font-weight: 600;
    color: #3b2214;
  }

  input {
    padding: 0.68rem 0.85rem;
    border: 1px solid #dfd3c3;
    border-radius: 10px;
    font-size: 0.95rem;
  }

  .btn-submit {
    margin-top: 0.4rem;
    padding: 0.75rem;
    border: none;
    border-radius: 10px;
    background: #2b1a10;
    color: #ffffff;
    font-weight: 600;
    font-size: 0.95rem;
    cursor: pointer;
  }

  .btn-submit:hover:not(:disabled) {
    background: #4a2c1d;
  }

  .btn-submit:disabled {
    opacity: 0.65;
    cursor: not-allowed;
  }

  .galat {
    margin: 1rem 0 0;
    padding: 0.7rem 0.85rem;
    border-radius: 10px;
    background: #fdecec;
    color: #a62b2b;
    font-size: 0.88rem;
  }
</style>
// GANTI PIN DI SINI (6 angka)
const PIN = "161857";
// Halaman tujuan setelah PIN benar
const TUJUAN = "./index.html";

(() => {
  const d = document.createElement("dialog");
  d.setAttribute("aria-label", "Masukkan PIN");
  d.innerHTML = `
    <form novalidate>
      <label for="pinInput">Masukkan PIN</label>
      <input id="pinInput" type="password" inputmode="numeric" autocomplete="off" maxlength="12">
      <p role="alert"></p>
      <div><button type="button">Batal</button><button type="submit">Buka</button></div>
    </form>`;
  const css = document.createElement("style");
  css.textContent = `
    dialog{border:1px solid #5b86d6;border-radius:18px;padding:24px;width:min(300px,86vw);background:#0b1430;color:#e6eeff;font-family:inherit;text-align:center}
    dialog::backdrop{background:rgba(3,7,20,.75);backdrop-filter:blur(4px)}
    dialog input{box-sizing:border-box;width:100%;margin-top:14px;padding:12px;font-size:22px;letter-spacing:8px;text-align:center;border-radius:10px;border:1px solid #5b86d6;background:#060b1d;color:#fff}
    dialog p{min-height:20px;margin:8px 0;color:#ff9c9c;font-size:13px}
    dialog div{display:flex;gap:10px}
    dialog button{flex:1;padding:10px;border-radius:99px;border:1px solid #5b86d6;background:transparent;color:inherit;cursor:pointer}
    dialog button[type=submit]{background:#1d3a80}`;
  document.head.append(css);
  document.body.append(d);

  const input = d.querySelector("input");
  const pesan = d.querySelector("p");

  // Cegat klik tombol "Masuk" sebelum skrip lama berjalan
  window.addEventListener("click", (e) => {
    const tombol = e.target.closest("a, button, [role=button], [onclick]");
    if (!tombol || d.contains(tombol) || !/^\s*masuk\b/i.test(tombol.textContent)) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    input.value = "";
    pesan.textContent = "";
    d.showModal();
    input.focus();
  }, true);

  d.querySelector("button[type=button]").onclick = () => d.close();

  d.querySelector("form").onsubmit = (e) => {
    e.preventDefault();
    if (input.value === PIN) {
      sessionStorage.setItem("compactPin", "ok");
      location.href = TUJUAN;
    } else {
      pesan.textContent = "PIN salah. Coba lagi.";
      input.value = "";
      input.focus();
    }
  };
})();

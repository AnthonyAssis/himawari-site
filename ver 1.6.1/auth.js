    const AUTH_API_URL = "https://shy-moon-2b8e.00001112422687sp.workers.dev";

async function atualizarMenuConta() {
  const menu = document.getElementById("dropdownMenu");
  if (!menu) return;

  const token = localStorage.getItem("token");

  if (!token) {
    menu.innerHTML = `
      <a href="painelLogin.html">Login</a>
      <a href="painelRegistro.html">Registrar</a>
    `;
    return;
  }

  try {
    const resposta = await fetch(`${AUTH_API_URL}/me`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`
      },
      body: JSON.stringify({})
    });

    const dados = await resposta.json();

    if (!resposta.ok || !dados.usuario) {
      localStorage.removeItem("token");
      localStorage.removeItem("usuario");
      menu.innerHTML = `
        <a href="painelLogin.html">Login</a>
        <a href="painelRegistro.html">Registrar</a>
      `;
      return;
    }

    menu.innerHTML = `
      <a href="perfil.html">Perfil</a>
      <a href="#" id="btnSairMenu">Sair</a>
    `;

    document.getElementById("btnSairMenu")?.addEventListener("click", (e) => {
      e.preventDefault();
      localStorage.removeItem("token");
      localStorage.removeItem("usuario");
      window.location.href = "index.html";
    });
    console.log("Resposta /me:", resposta.status, dados);
  } catch {

    menu.innerHTML = `
      <a href="painelLogin.html">Login</a>
      <a href="painelRegistro.html">Registrar</a>
    `;
    console.log("Resposta /me:", resposta.status, dados);
  }
}



if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", atualizarMenuConta);
} else {
  atualizarMenuConta();
}
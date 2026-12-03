const AUTH_MENU_API_URL = "https://shy-moon-2b8e.00001112422687sp.workers.dev";
const AUTH_MENU_FOTO_PADRAO = "./sprites/userPng.png";

function ehUsuarioAdmin(usuario) {
  return Boolean(usuario) && (Number(usuario.admin) === 1 || usuario.admin === true);
}

function renderizarMenuDeslogado(menu, dropdownImg) {
  menu.innerHTML = `
    <a href="painelLogin.html">Login</a>
    <a href="painelRegistro.html">Registrar</a>
  `;
  if (dropdownImg) {
    dropdownImg.src = AUTH_MENU_FOTO_PADRAO;
  }
}

async function atualizarMenuConta() {
  const menu = document.getElementById("dropdownMenu");
  const dropdownImg = document.querySelector("#dropdownTrigger img");
  if (!menu) return;

  const token = localStorage.getItem("token");

  if (!token) {
    renderizarMenuDeslogado(menu, dropdownImg);
    return;
  }

  try {
    const resposta = await fetch(`${AUTH_MENU_API_URL}/me`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`
      },
      body: JSON.stringify({})
    });

    const dados = await resposta.json();

    if (!resposta.ok || !dados?.usuario) {
      localStorage.removeItem("token");
      localStorage.removeItem("usuario");
      renderizarMenuDeslogado(menu, dropdownImg);
      return;
    }

    const usuario = dados.usuario;
    localStorage.setItem("usuario", JSON.stringify(usuario));

    const linkAdmin = ehUsuarioAdmin(usuario)
      ? `<a href="PainelAdmin.html">Painel Admin</a>`
      : "";

    menu.innerHTML = `
      <a href="perfil.html">Perfil (${usuario.user})</a>
      ${linkAdmin}
      <a href="#" id="btnSairMenu">Sair</a>
    `;

    if (dropdownImg) {
      dropdownImg.onerror = () => {
        dropdownImg.src = AUTH_MENU_FOTO_PADRAO;
      };
      dropdownImg.src = usuario.user_pfp_url && usuario.user_pfp_url.trim()
        ? usuario.user_pfp_url.trim()
        : AUTH_MENU_FOTO_PADRAO;
    }

    document.getElementById("btnSairMenu")?.addEventListener("click", (e) => {
      e.preventDefault();
      localStorage.removeItem("token");
      localStorage.removeItem("usuario");
      renderizarMenuDeslogado(menu, dropdownImg);
      window.location.href = "index.html";
    });
  } catch (erro) {
    console.error("Erro ao consultar /me:", erro);
    renderizarMenuDeslogado(menu, dropdownImg);
  }
}

document.addEventListener("DOMContentLoaded", atualizarMenuConta);
window.addEventListener("pageshow", atualizarMenuConta);
window.addEventListener("storage", atualizarMenuConta);
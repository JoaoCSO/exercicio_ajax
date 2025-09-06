async function carregarPerfil() {
    const url = "https://api.github.com/users/JoaoCSO";

    try {
        const resposta = await fetch(url);
        if (!resposta.ok) {
            throw new Error("Erro ao buscar dados da API");
        }

        const dados = await resposta.json();

        // Atualizando os elementos
        document.querySelector(".profile-avatar").src = dados.avatar_url;
        document.querySelector(".profile-name").textContent = dados.name || "Nome não disponível";
        document.querySelector(".profile-username").textContent = "@" + dados.login;
        document.querySelector("#repos").textContent = dados.public_repos;
        document.querySelector("#followers").textContent = dados.followers;
        document.querySelector("#following").textContent = dados.following;
        document.querySelector(".profile-link").href = dados.html_url;

    } catch (erro) {
        console.error("Erro ao carregar perfil:", erro);
        document.querySelector(".profile-name").textContent = "Erro ao carregar dados";
    }
}

carregarPerfil();

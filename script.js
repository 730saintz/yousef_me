
  const username = "730saintz";
  const container = document.getElementById("repos");

  fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=6`)
    .then(response => response.json())
    .then(repos => {
      repos
        .filter(repo => !repo.fork)
        .forEach(repo => {
          const card = document.createElement("div");
          card.className = "repo-card";
          card.innerHTML = `
            <h3><a href="${repo.html_url}" target="_blank">${repo.name}</a></h3>
            <p>${repo.description || "No description provided."}</p>
            <span class="repo-lang">${repo.language || "Code"}</span>
          `;
          container.appendChild(card);
        });
    })
    .catch(err => {
      container.innerHTML = "<p>Could not load repositories.</p>";
      console.error(err);
    });
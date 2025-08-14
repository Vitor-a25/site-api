const content = document.getElementById('detail');
const id = Number(window.location.hash.replace("#", ""))

async function getCharacterDetails() {
  if (isNaN(id)) {
    content.innerHTML = '<p>Personagem não encontrado. <a href="index.html">Voltar</a></p>';
    return;
  }

  try {
    const response = await fetch(`https://rickandmortyapi.com/api/character/${id}`);
    if (!response.ok) {
      throw new Error('Personagem não encontrado');
    }
    const character = await response.json();
    
    content.innerHTML = `
      <h1>${character.name}</h1>
      <img src="${character.image}" alt="${character.name}" style="max-width: 300px;">
      <p><strong>Status:</strong> ${character.status}</p>
      <p><strong>Espécie:</strong> ${character.species}</p>
      <p><strong>Gênero:</strong> ${character.gender}</p>
      <p><strong>Origem:</strong> ${character.origin.name}</p>
      <a href="index.html">Voltar para a lista</a>
    `;
  } catch (error) {
    console.error('Erro ao buscar personagem:', error);
    content.innerHTML = `
      <p>Erro ao carregar personagem. <a href="index.html">Voltar</a></p>
    `;
  }
}

getCharacterDetails();
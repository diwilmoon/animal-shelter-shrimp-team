

const sections = [
  'header',
  'hero',
  'adoption',
  'support',
  'reviews',
  'suggestion',
  'following',
  'about'
];

async function loadAllSections() {
  for (const name of sections) {
    const container = document.getElementById(name);
    if (!container) continue;

    try {
      const response = await fetch(`sections/${name}.html`);
      if (!response.ok) throw new Error(`Ошибка загрузки ${name}.html`);
      container.innerHTML = await response.text();
    } catch (error) {
      console.error(error);
    }
  }
}

loadAllSections();
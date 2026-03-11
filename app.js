const features = [
    {
        name: 'PROJECT.md',
        desc: 'Fuente de verdad — reglas del proyecto en un solo lugar.',
    },
    {
        name: 'copilot-instructions.md',
        desc: 'Puente para que Copilot lea las reglas de PROJECT.md.',
    },
    {
        name: 'CLAUDE.md',
        desc: 'Puente para que Claude Extension lea las reglas de PROJECT.md.',
    },
    {
        name: '.instructions.md',
        desc: 'Reglas automáticas por tipo de archivo (HTML, CSS, JS).',
    },
    {
        name: '.prompt.md',
        desc: 'Plantillas de tareas reutilizables (/slash commands).',
    },
    {
        name: '.agent.md',
        desc: 'Agentes especializados con herramientas restringidas.',
    },
    {
        name: 'mcp.json',
        desc: 'Configuración de servidores MCP (servicios externos).',
    },
];

const renderFeatures = () => {
    const list = document.getElementById('features-list');
    if (!list) return;

    const fragment = document.createDocumentFragment();

    for (const feature of features) {
        const li = document.createElement('li');
        li.className = 'feature-item';
        li.innerHTML = `
      <div class="feature-item__name">${feature.name}</div>
      <div class="feature-item__desc">${feature.desc}</div>
    `;
        fragment.appendChild(li);
    }

    list.appendChild(fragment);
};

renderFeatures();

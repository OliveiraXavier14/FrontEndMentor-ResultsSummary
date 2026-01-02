const categoryColors = {
    Reaction: {text: 'hsl(0, 100%, 67%)', background: '#FFF6F7'},
    Memory: {text: 'hsl(39, 100%, 56%)', background: '#FFFAF4'},
    Verbal: {text: 'hsl(166, 100%, 37%)', background: '#F2FDF9'},
    Visual: {text: 'hsl(234, 85%, 45%)', background: '#F2F0FF'},
}

fetch('data.json')
    .then(response => response.json())
    .then(data => {
        const itemsContainer = document.querySelector('.boxItems');

        data.forEach(item => {
            const colors = categoryColors [item.category] || { background: '#ccc', text: '#000' };
            const itemDiv = document.createElement('div');

            itemDiv.className = 'category-item';
            itemDiv.style.background = colors.background;
            itemDiv.style.color = colors.text;

            itemDiv.innerHTML = `
            <img src="${item.icon}" alt="${item.category} icon" class="categoria-icon">
            <span class="categoria-nome">${item.category}</span>
            <span class="categoria-pontuacao"><span class="pontos">${item.score}</span> / 100</span>
            `;

            itemsContainer.appendChild(itemDiv);
        });
    })
    .catch(error => {
        console.error('Erro ao carregar data.json:', error);
    
    })
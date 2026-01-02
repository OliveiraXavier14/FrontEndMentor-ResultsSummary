# Frontend Mentor - Results summary component solution

This is a solution to the [Results summary component challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/results-summary-component-CE_K6s0maV). Frontend Mentor challenges help you improve your coding skills by building realistic projects. 

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
- [Author](#author)


## Overview

### The challenge

Users should be able to:

- View the optimal layout for the interface depending on their device's screen size
- See hover and focus states for all interactive elements on the page
- **Bonus**: Use the local JSON data to dynamically populate the content

### Screenshot

[Desktop](./assets/images/screenshots/Desktop.png)
[Mobile](./assets/images/screenshots/Mobile.png)

### Links

- Solution URL: [Solution URL here](https://your-solution-url.com)
- Live Site URL: [Live site URL](https://oliveiraxavier14.github.io/FrontEndMentor-ResultsSummary/)

## My process

### Built with

- CSS custom properties
- Flexbox
- Mobile-first workflow

### What I learned

The major thing I learned in this project was how to use the fetch method to retrieve data from JSON files. This allowed me to dynamically populate the content without hardcoding values, making the component more flexible and data-driven.

```js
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
```

## Author

- Website - [Xavier Oliveira](https://www.xavieroliveiradev.pt/)
- Frontend Mentor - [@OliveiraXavier14](https://www.frontendmentor.io/profile/OliveiraXavier14)

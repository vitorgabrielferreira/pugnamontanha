document.addEventListener('DOMContentLoaded', () => {
    const imageCard = document.getElementById('imagemcard');
    const cardtitulo = document.getElementById('cardtitulo');
    const cardautor = document.getElementById('cardautor');
    const carddescriçao = document.getElementById('carddescriçao');
    const cardimagem1 = document.getElementById('cardimagem1');

    const imageData = {
        title: "Pug na Montanha",
        author: "Imagem gerada por IA",
        description: "Uma vista espetacular das montanhas."
    };

    cardtitulo.textContent = imageData.title;
    cardautor.textContent = imageData.author;
    carddescriçao.textContent = imageData.description;

    let isDescriptionVisible = false;

    imageCard.addEventListener('mouseenter', () => {
        if (!isDescriptionVisible) {
            cardtitulo.classList.remove('hidden');
            cardautor.classList.remove('hidden');
            carddescriçao.classList.add('hidden');
        }
    });

    imageCard.addEventListener('mouseleave', () => {
        if (!isDescriptionVisible) {
            cardtitulo.classList.add('hidden');
            cardautor.classList.add('hidden');
        }
    });

    cardimagem1.addEventListener('click', () => {
        isDescriptionVisible = !isDescriptionVisible;
        if (isDescriptionVisible) {
            cardtitulo.classList.add('hidden');
            cardautor.classList.add('hidden');
            carddescriçao.classList.remove('hidden');
        } else {
            cardtitulo.classList.remove('hidden');
            cardautor.classList.remove('hidden');
            carddescriçao.classList.add('hidden');
        }
    });
});

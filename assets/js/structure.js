// La banniere change lors du passage de la souris

let banniere = document.querySelector('#banniere');

banniere.addEventListener('mouseover', function () {
    this.style.backgroundImage = `url(./assets/img/homme_cheval.png)`;
    this.querySelector('#banniere-text').style.color = 'white';
})

banniere.addEventListener('mouseout', function () {
    this.style.backgroundImage = `url(./assets/img/banniere.png)`;
    this.querySelector('#banniere-text').style.transition = 'background - color 3s ease -in -out';
    this.querySelector('#banniere-text').style.color = "#05435c";
})



if (localStorage.getItem('theme') == 'dark') {
    updateThemeAssets('croix', './assets/img/croix.png');
    updateThemeAssets('stetho', './assets/img/outil-medical-stethoscope.png');
} else {
    document.querySelector('#croix').setAttribute('src', './assets/img/croix-rouge.png');
    document.querySelector('#stetho').setAttribute('src', './assets/img/outil-medical-stethoscope.png');
}



let lightDark = document.querySelector('#dark-light');

if (localStorage.getItem('theme') == 'light') {
    document.body.classList.remove('dark-mode');
    if (document.body.id == "home") {
        updateThemeAssets('croix', './assets/img/croix-rouge.png');
        updateThemeAssets('stetho', './assets/img/outil-medical-stethoscope.png');
    } else if (document.body.id == "service") {
        updateThemeAssets('pas', './assets/img/impressions-danimaux.png');
        updateThemeAssets('os', './assets/img/os.png');
        updateThemeAssets('healthcare', './assets/img/soins-de-sante.png');
    }
} else {
    document.body.classList.add('dark-mode');
    if (document.body.id == "home") {
        updateThemeAssets('croix', './assets/img/croix.png');
        updateThemeAssets('stetho', './assets/img/coeur.png');
    } else if (document.body.id == "service") {
        updateThemeAssets('pas', './assets/img/pattes_colored.png');
        updateThemeAssets('os', './assets/img/os_colored.png');
        updateThemeAssets('healthcare', './assets/img/sante.png');
    }
}


function updateThemeAssets(name, src = null) {
    if (localStorage.getItem('theme') === "dark") {
        switch (name) {
            case 'croix':
                document.querySelector('#croix').setAttribute('src', src);
                break;
            case 'stetho':
                document.querySelector('#stetho').setAttribute('src', src);
                break;
            case 'pas':
                document.querySelector('#pas').setAttribute('src', src);
                break;
            case 'os':
                document.querySelector('#os').setAttribute('src', src);
                break;
            case 'healthcare':
                document.querySelector('#healthcare').setAttribute('src', src);
        }
    } else {
        switch (name) {
            case 'croix':
                document.querySelector('#croix').setAttribute('src', src);
                break;
            case 'stetho':
                document.querySelector('#stetho').setAttribute('src', src);
                break;
            case 'pas':
                document.querySelector('#pas').setAttribute('src', src);
                break;
            case 'os':
                document.querySelector('#os').setAttribute('src', src);
                break;
            case 'healthcare':
                document.querySelector('#healthcare').setAttribute('src', src);
        }
    }
}


lightDark.addEventListener('click', function () {
    if (!document.querySelector('body').classList.contains('dark-mode')) {
        document.querySelector('body').classList.add('dark-mode');

        this.textContent = 'on';
        localStorage.setItem('theme', 'dark');

        // Redistribution des images : 
        if (document.body.id == "home") {
            updateThemeAssets('croix', './assets/img/croix.png');
            updateThemeAssets('stetho', './assets/img/coeur.png');
        } else if (document.body.id == "service") {
            updateThemeAssets('pas', './assets/img/pattes_colored.png');
            updateThemeAssets('os', './assets/img/os_colored.png');
            updateThemeAssets('healthcare', './assets/img/sante.png');
        }
    } else {
        document.querySelector('body').classList.remove('dark-mode');
        this.textContent = "off";
        localStorage.setItem('theme', 'light');

        // redistrib des images : 
        if (document.body.id == "home") {
            updateThemeAssets('croix', './assets/img/croix-rouge.png');
            updateThemeAssets('stetho', './assets/img/outil-medical-stethoscope.png');
        } else if (document.body.id == "service") {
            updateThemeAssets('pas', './assets/img/impressions-danimaux.png');
            updateThemeAssets('os', './assets/img/os.png');
            updateThemeAssets('healthcare', './assets/img/soins-de-sante.png');
        }
    }
})

const button = document.querySelector('#about-presentation button');

button.addEventListener('click', function () {
    let existing = document.querySelector('.read-more');

    if (existing) {
        existing.classList.toggle('opened');
    } else {
        const div = document.createElement('div');
        const p = document.createElement('p');

        p.textContent = `Our mission is to provide the highest standard of veterinary care in a safe, friendly, and welcoming environment.

With a dedicated team of experienced veterinarians, veterinary nurses, and animal lovers, we offer personalized attention to every patient — whether it’s for a routine check-up, preventive care, or emergency treatment.

We take the time to listen, explain, and support every step of your pet’s health journey.`;

        div.classList.add('read-more', 'opened');
        div.appendChild(p);
        this.parentElement.appendChild(div);
    }
});

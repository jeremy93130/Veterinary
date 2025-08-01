let nom = document.querySelector('#name');
let adress = document.querySelector('#adress');
let phone = document.querySelector('#phone');
let textArea = document.querySelector('#message');

let form = document.querySelector('form');


function validateForm(entryType, value) {
    switch (entryType) {
        case 'nom':
            return /^[A-Za-zÀ-ÖØ-öø-ÿ' -]{2,30}$/.test(value.trim());
        case 'adress':
            return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());
        case 'phone':
            return /^\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}$/.test(value.trim());
        case 'message':
            return true;
        default:
            return false;
    }
}

validateForm('fullName', 'blabla');
form.addEventListener('submit', function (event) {
    event.preventDefault();

    if (!nom.value || !adress.value || !phone.value || !textArea.value) {
        alert("Please fill up all the blocks !");
        return;
    }

    let testFullName = validateForm('nom', nom.value);
    let testAdress = validateForm('adress', adress.value);
    let testPhone = validateForm('phone', phone.value);
    let testMessage = validateForm('message', textArea.value);

    if (!testFullName || !testAdress || !testPhone || !testMessage) {
        alert("One of the fields is incorrect.");
        return;
    }

    let successDiv = document.createElement('div');
    let successP = document.createElement('p');
    successP.style.color = "green";
    successP.textContent = "Thank you! Your message was sent successfully.";

    successDiv.appendChild(successP);
    textArea.parentElement.insertBefore(successDiv, textArea.nextSibling);

    setTimeout(() => {
        successDiv.remove();
    }, 2000);


    nom.value = '', adress.value = '', phone.value = '', textArea.value = '';
})
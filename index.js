let generatedPasswordEl = document.querySelector('#generated-password')
let refreshTokenBtn = document.querySelector('#refresh-token')
let range = document.querySelector('.range-input')
let settingOptions = document.querySelectorAll('.checkbox-card')
let checkUppercase = document.querySelector('#check-uppercase')
let checkDigits = document.querySelector('#check-digits')
let checkSymbols = document.querySelector('#check-symbols')
let charlanEl = document.querySelector('#cher-len')
let btnIncr = document.querySelector('#btn-incr')
let btnDecr = document.querySelector('#btn-decr')
let btnCopy = document.querySelector('.btn-copy')

let digits = '0123456789';
let symbols = '!@#$%^&*()_+~`|}{[];?><,./-=';
let letters = 'abcdefghijklmnopqrstuvwxyz';

let char_len = 16


function init() {

    settingOptions.forEach((value, indexedDB, array) => {
        let checkbox = value.querySelector('input');
        value.onclick = () => {
            checkbox.checked = !checkbox.checked
        }
        
    })
}

function handlePasswordCopy() {
    navigator.clipboard.writeText(generatedPasswordEl.innerHTML.toString())
    .then(()=>{alert('Copied!')})
    .catch((err)=>{console.log(err);})
}

function handleRange(){
    char_len = range.value;
    charlanEl.innerHTML = char_len;
}


function decrement() {
    char_len--;
    charlanEl.innerHTML = char_len;
}

function increment() {
    char_len++;
    charlanEl.innerHTML = char_len;
}

// функйия генерации паролей
function generatePassword() {
    let active_charts = letters
    let generated_password = '';

    if (checkSymbols.checked) {active_charts+=symbols;}
    if (checkDigits.checked) {active_charts+=digits;}


    for (let i = 0; i < range.value; i++) {
        let random = Math.floor(Math.random() * active_charts.length)
        generated_password += active_charts[random]
    }

    generatedPasswordEl.innerHTML = generated_password;

    generatePassword = '';
    handleRange(); 
}




refreshTokenBtn.addEventListener('click', generatePassword);
range.addEventListener('input', handleRange);
handleRange();

btnDecr.onclick = decrement;
btnIncr.onclick = increment;
btnCopy.onclick = handlePasswordCopy;

// Запуск инита
init();
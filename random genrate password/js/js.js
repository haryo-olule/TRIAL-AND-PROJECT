let password = document.getElementById('password');
let generateButton = document.getElementById('generate');
let copyButton = document.getElementById('copy');

generateButton.addEventListener('click', function () {
    let letter = 'abcdefghijklmnopqrstuvwxyz';
    let number = '0123456789';
    let specialChar = '!@#$%^&*()-=+[{]}|;:<>,.?/~';
    let passwordLength = 12;

    // Initial mandatory characters for the password
    let passwordArray = [
        letter[Math.floor(Math.random() * letter.length)], // lowercase letter
        letter[Math.floor(Math.random() * letter.length)].toUpperCase(), // uppercase letter
        number[Math.floor(Math.random() * number.length)], // number
        specialChar[Math.floor(Math.random() * specialChar.length)] // special character
    ];

    let allChars = [...letter, ...number, ...specialChar,];

    // Fill the rest of the password
    for (let i = passwordArray.length; i < passwordLength; i++) {
        passwordArray.push(allChars[Math.floor(Math.random() * allChars.length)]);
    }
    

    // Join the array to create the password
    let generatedPassword = passwordArray.join('');
    password.value = generatedPassword;
    console.log('Generated Password: ' + generatedPassword);
});

copyButton.addEventListener('click', function () {
    password.select();
    navigator.clipboard.writeText(password.value).then(() => {
        alert('Password copied to clipboard!');
    }).catch(() => {
        alert('Failed to copy password.');
    });
});

const inputSlider = document.querySelector("[data-lengthSlider]");
const lengthDisplay = document.querySelector("[data-lengthNumber]");

const passwordDisplay = document.querySelector("[data-passwordDisplay]");
const copyBtn = document.querySelector("[data-copy]");
const copyMsg = document.querySelector("[data-copyMsg]");
const uppercaseCheck = document.querySelector("#uppercase");
const lowercaseCheck = document.querySelector("#lowercase");
const numbersCheck = document.querySelector("#numbers");
const symbolsCheck = document.querySelector("#symbols");
const indicator = document.querySelector("[data-indicator]");
const generateBtn = document.querySelector(".generateButton");
const allCheckBox = document.querySelectorAll("input[type=checkbox]");
const symbols = '~`!@#$%^&*()_-+={[}]|:;"<,>.?/';


//initially
let password = "";
let passwordLength = 15;
let checkCount = 0;
handleSlider();
//set strength circle color to grey


//set passwordLength
function handleSlider() {
    inputSlider.value = passwordLength;
    lengthDisplay.innerText = passwordLength;
    //or kuch bhi karna chahiye ? - HW
}

function setIndicator(color) {
    indicator.style.backgroundColor = color;
    //shadow - HW 
}
function getRandInteger(min, max) {
    return Math.floor(Math.random() * (max - min) + min);
}
function generateRandomNumber() {
    return getRandInteger(0, 9);
}
function generateLowerCase() {
    return String.fromCharCode(getRandInteger(97, 123));
}
function generateUpperCase() {
    return String.fromCharCode(getRandInteger(65, 91));
}
function generateSymbol() {
    const randNum = getRandInteger(0, symbols.length);
    return symbols.charAt(randNum);
}
function calcStrength() {
    let hasUpper = false, hasLower = false, hasNum = false, hasSym = false;
    if (uppercaseCheck.checked) hasUpper = true;
    if (lowercaseCheck.checked) hasLower = true;
    if (numbersCheck.checked) hasNum = true;
    if (symbolsCheck.checked) hasSym = true;

    if (hasUpper && hasLower && (hasNum || hasSym) && passwordLength >= 8) {
        setIndicator("#0f0"); // green
    } else if ((hasLower || hasUpper) && (hasNum || hasSym) && passwordLength >= 6) {
        setIndicator("#ff0"); // yellow
    } else {
        setIndicator("#f00"); // red
    }
}
async function copyContent() {
    try {
        await navigator.clipboard.writeText(passwordDisplay.value);
        copyMsg.innerText = "Copied";
    } catch (e) {
        copyMsg.innerText = "Failed";
    }
    //to make copy message disappear after 2 seconds
    copyMsg.classList.add("active");
    setTimeout(() => {
        copyMsg.classList.remove("active");
    }, 2000);
}
inputSlider.addEventListener("input", (e) => {
    passwordLength = e.target.value;
    lengthDisplay.innerText = passwordLength;
    handleSlider();
}
);
copyBtn.addEventListener("click", () => {
    if (passwordDisplay.value) {
        copyContent();
    }
});
function handleCheckBoxChange() {
    checkCount = 0;
    allCheckBox.forEach((checkbox) => {
        if (checkbox.checked) {
            checkCount++;
        }
    });
    //special case
    if (passwordLength < checkCount) {
        passwordLength = checkCount;
        handleSlider();
    }
}
allCheckBox.forEach((checkbox) => {
    checkbox.addEventListener("change", handleCheckBoxChange);
});

generateBtn.addEventListener("click", () => {
    //first lets check if any checkbox is checked

    if (checkCount <= 0) return;

    if (passwordLength < checkCount) {
        passwordLength = checkCount;
        handleSlider();
    }
    //lets start the journey to find new password
    password = "";
    //atleast one character from each checkbox
    if (uppercaseCheck.checked) {
        password += generateUpperCase();
    }
    if (lowercaseCheck.checked) {
        password += generateLowerCase();
    }
    if (numbersCheck.checked) {
        password += generateRandomNumber();
    }
    if (symbolsCheck.checked) {
        password += generateSymbol();
    }
    //remaining characters
    for (let i = password.length; i < passwordLength; i++) {
        const funcArr = [];
        if (uppercaseCheck.checked) funcArr.push(generateUpperCase);
        if (lowercaseCheck.checked) funcArr.push(generateLowerCase);
        if (numbersCheck.checked) funcArr.push(generateRandomNumber);
        if (symbolsCheck.checked) funcArr.push(generateSymbol);

        const randIndex = getRandInteger(0, funcArr.length);
        password += funcArr[randIndex]();
    }
    //shuffle the password
    password = shufflePassword(Array.from(password));
    //show in UI
    passwordDisplay.value = password;
    calcStrength();
}
);
function shufflePassword(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array.join("");
}  
//initial call
handleCheckBoxChange();
calcStrength();
setIndicator("#ccc"); // set initial color to grey
passwordDisplay.value = ""; // clear the password display initially
passwordLength = 15; // reset password length to default
inputSlider.value = passwordLength; // update slider to reflect default length
lengthDisplay.innerText = passwordLength; // update length display to reflect default length
password = ""; // reset password to empty string
passwordDisplay.value = ""; // clear the password display initially         

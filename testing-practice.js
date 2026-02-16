function capitalize(input) {
    if (typeof input !== "string") return "Error! must be string!";
    if (input.length === 0) return "Error! String length must be at least 1";
    return input.charAt(0).toUpperCase() + input.slice(1);
}

function reverseString(input) {
    if (typeof input !== "string") return "Error! must be string!";
    if (input.length === 0) return "Error! String length must be at least 1";
    let splitString = input.split("");
    let reverseArray = [];
    splitString.forEach((letter) => {
        reverseArray.unshift(letter);
    })
    let result = "";
    reverseArray.forEach((letter) => {
        result += letter;
    })
    return result;
}

const calculator = {
    add(a,b) {
        if (typeof a !== "number" || typeof b !== "number") return "Error! input must be numbers";
        return a + b;
    },
    subtract(a,b) {
        if (typeof a !== "number" || typeof b !== "number") return "Error! input must be numbers";
        return a - b;
    },
    divide(a,b) {
        if (typeof a !== "number" || typeof b !== "number") return "Error! input must be numbers";
        return a / b;
    },
    multiply(a,b) {
        if (typeof a !== "number" || typeof b !== "number") return "Error! input must be numbers";
        return a * b;
    }
}

function caesarCipher(str, shiftFactor) {
    if (typeof str !== "string") return "Error! input must be string!";
    if (!Number.isInteger(shiftFactor)) return "Error! shiftFactor must be an integer!";
    const table = "abcdefghijklmnopqrstuvwxyz";
    let result = '';
    const regex = /[a-z]/;
    const lowerCaseStr = str.toLowerCase();
    for (const letter of lowerCaseStr) {
        if (!regex.test(letter)) {
            result += letter;
        }
        else {
            let newLetterIndex = table.indexOf(letter) + shiftFactor;
            if (newLetterIndex >= 26) {
                newLetterIndex = newLetterIndex - 26;
            }
            
            result += table[newLetterIndex];
        }
    }
    let finalOutput = '';
    for (let i = 0; i < str.length; i++) {
        if (str[i] === str[i].toUpperCase()) {
            finalOutput += result[i].toUpperCase();
        }
        else {
            finalOutput += result[i];
        }
    }
    return finalOutput; 
}

function analyzeArray(arr) {
    if (!Array.isArray(arr)) return "Error! input must be an array!";
    let sum = 0;
    for (let i = 0; i < arr.length; i++) {
        if (!Number.isInteger(arr[i])) {
            return "Error! array must contain only numbers";
        }
        sum += arr[i];
    }
    const avg = sum / arr.length;
    const findMin = Math.min(...arr);
    const findMax = Math.max(...arr);

    const output = {
        average: avg,
        min: findMin,
        max: findMax,
        length: arr.length
    };
    return output;
}

export { capitalize, reverseString, calculator, caesarCipher, analyzeArray };
import {capitalize, reverseString, calculator, caesarCipher, analyzeArray} from './testing-practice.js';


//capitalize()
describe('capitalize', () => {
    test('check that input is string', () => {
        expect(capitalize(123)).toBe("Error! must be string!");
    });
});

describe('capitalize', () => {
    test('check or empty string', () => {
        expect(capitalize("")).toBe("Error! String length must be at least 1");
    })
})

describe('capitalize', () => {
    test('capitalize first letter of string', () => {
        expect(capitalize("apple")).toBe("Apple");
    });
});

describe('capitalize', () => {
    test('handles multiple words', () => {
        expect(capitalize("hello world")).toBe("Hello world");
    });
});

//reverseString()
describe('reverseString', () => {
    test('check that input is string', () => {
        expect(reverseString(123)).toBe("Error! must be string!");
    });
});

describe('reverseString', () => {
    test('check or empty string', () => {
        expect(reverseString("")).toBe("Error! String length must be at least 1");
    });
});

describe('reverseString', () => {
    test('handles single word', () => {
        expect(reverseString("apple")).toBe("elppa");
    });
});

describe('reverseString', () => {
    test('handles multiple words', () => {
        expect(reverseString("abc def ghi")).toBe("ihg fed cba");
    });
});

describe('reverseString', () => {
    test('handles special characters', () => {
        expect(reverseString("abc def!")).toBe("!fed cba");
    });
});


//calculator.add()
describe('calculator.add()', () => {
    test('checks input to be number', () =>{
        expect(calculator.add("a", "3")).toBe("Error! input must be numbers");
    });
});

describe('calculator.add()', () => {
    test('function adds correctly', () => {
        expect(calculator.add(1,2)).toEqual(3);
    });
});

describe('calculator.add()', () => {
    test('handles floats', () => {
        expect(calculator.add(1.5,2.5)).toBeCloseTo(4);
    });
});

describe('calculator.add()', () => {
    test('handles negative numbers', () => {
        expect(calculator.add(-2,-1)).toEqual(-3);
    });
});

//calculator.subtract()
describe('calculator.subtract()', () => {
    test('checks input to be number', () =>{
        expect(calculator.subtract("a", "3")).toBe("Error! input must be numbers");
    });
});

describe('calculator.subtract()', () => {
    test('handles floats', () => {
        expect(calculator.subtract(1.5,2.5)).toBeCloseTo(-1);
    });
});

describe('calculator.subtract()', () => {
    test('handles negative numbers', () => {
        expect(calculator.subtract(-2,-1)).toEqual(-1);
    });
});

//calculator.divide()
describe('calculator.divide()', () => {
    test('checks input to be number', () =>{
        expect(calculator.divide("a", "3")).toBe("Error! input must be numbers");
    });
});

describe('calculator.divide()', () => {
    test('handles floats', () => {
        expect(calculator.divide(1.5,2.5)).toBeCloseTo(0.6);
    });
});

describe('calculator.divide()', () => {
    test('handles negative numbers', () => {
        expect(calculator.divide(-2,-1)).toEqual(2);
    });
});


//calculator.multiply()
describe('calculator.multiply()', () => {
    test('checks input to be number', () =>{
        expect(calculator.multiply("a", "3")).toBe("Error! input must be numbers");
    });
});

describe('calculator.multiply()', () => {
    test('handles floats', () => {
        expect(calculator.multiply(1.5,2.5)).toBeCloseTo(3.75);
    });
});

describe('calculator.multiply()', () => {
    test('handles negative numbers', () => {
        expect(calculator.multiply(-2,-1)).toEqual(2);
    });
});

//caesarCipher()
describe('caesarCipher', () => {
    test('check input to be string', () => {
        expect(caesarCipher(123, 1)).toBe("Error! input must be string!");
    });
});

describe('caesarCipher', () => {
    test('check shiftFactor to be int', () => {
        expect(caesarCipher("abc", 1.4)).toBe("Error! shiftFactor must be an integer!");
    });
});

describe('caesarCipher', () => {
    test('check work on alphabets', () => {
        expect(caesarCipher("abc", 2)).toBe("cde");
    });
});

describe('caesarCipher', () => {
    test('check that index wraps', () => {
        expect(caesarCipher("xyz", 3)).toBe("abc");
    });
});

describe('caesarCipher', () => {
    test('check preserves uppercase', () => {
        expect(caesarCipher("aBcD", 3)).toBe("dEfG");
    });
});

describe('caesarCipher', () => {
    test('check works with non alphabets', () => {
        expect(caesarCipher("123 #$% xyZ", 1)).toBe("123 #$% yzA");
    });
});

//analyzeArray()
describe('analyzeArray', () => {
    test('check input is array', () => {
        expect(analyzeArray("abc")).toBe("Error! input must be an array!");
    });
});

describe('analyzeArray', () => {
    test('check value of all indexes are numbers', () => {
        expect(analyzeArray(["a", 2, 3])).toBe("Error! array must contain only numbers");
    })
})

// describe('check that function returns an object', () => {
//     test('check that function returns an object', () => {
//         expect(analyzeArray([1,2])).toEqual({})
//     })
// })

const object = analyzeArray([1,2,3]);

describe('analyzeArray', () => {
    test('check that average is working', () => {
        expect(object.average).toBe(2);
    });
});

describe('analyzeArray', () => {
    test('check that min is working', () => {
        expect(object.min).toBe(1);
    });
})

describe('analyzeArray', () => {
    test('check that max is working', () => {
        expect(object.max).toBe(3);
    });
});

describe('analyzeArray', () => {
    test('check that length is working', ()=> {
        expect(object.length).toBe(3);
    });
});

// 1. Reverse a String

function reverseString(input) {
    let reverse = "";
    for (let i = input.length - 1; i >= 0; i--) {
        reverse += input[i];
    }
    return reverse;
}

let inputString = "javascript";
// let inputString = "title";
console.log("Input:", inputString); console.log("Output:", reverseString(inputString));





// 2. Palindrome Check

function isPalindrome(input) {
    let start = 0;
    let end = input.length - 1;

    while (start < end) {
        if (input[start] !== input[end]) {
            return false;
        }
        start++;
        end--;
    }

    return true;
}

let firstInput = "madam";
console.log("Input:", firstInput);
console.log("Output:", isPalindrome(firstInput));

let secondInput = "hello";
console.log("Input:", secondInput);
console.log("Output:", isPalindrome(secondInput));





// 3. Find the Maximum Number in an Array

function getMaxNumber(arr) {
    let max = arr[0];
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > max) {
            max = arr[i];
        }
    }
    return max;
}

let numbers =[1, 5, 3, 9, 2]
// let numbers = [-1, -5, -3, -9, -2];
// let numbers = [-1, -5, -3, -9, 2];
console.log("Input:", numbers); console.log("Output:", getMaxNumber(numbers));





// 4. Factorial Calculation

function calcFactorial(n) {
    let result = 1;
    for (let i = n; i >= 1; i--) {
        result *= i;
    }
    return result;
}

let n = 5;
if (n >= 0) {
    console.log(n + "! = " + calcFactorial(n));
} else {
    console.log("Please enter a non-negative number");
}





// 5. Prime Number Check

function isPrime(num) {
    if (num <= 1) {
        return false;
    }

    for (let i = 2; i < num; i++) {
        if (num % i === 0) {
            return false;
        }
    }

    return true;
}

let number = 7;
// let number = 10; // let number = 200; 
console.log("Input:", number);
console.log("Output:", isPrime(number));





// 6. Remove Duplicates from an Array

function removeDuplicates(arr) {
    let noRepeat = [];

    for (let i = 0; i < arr.length; i++) {
        let alreadyAdded = false;

        for (let j = 0; j < i; j++) {
            if (arr[i] === arr[j]) {
                alreadyAdded = true;
                break;
            }
        }

        if (!alreadyAdded) {
            noRepeat[noRepeat.length] = arr[i];
        }
    }

    return noRepeat;
}

let num = [1, 2, 2, 3, 4, 4, 5];
console.log("Input:", num);
 console.log("Output:", removeDuplicates(num));






// 7. Find the Missing Number in a Sequence 

function findMissingNumber(nums) {
    if (nums.length === 0) {
        return null;
    }
    let minVal = nums[0];
    let maxVal = nums[0];

    for (let i = 1; i < nums.length; i++) {
        if (nums[i] < minVal) {
            minVal = nums[i];
        }
        if (nums[i] > maxVal) {
            maxVal = nums[i];
        }
    }

    let fullRangeSum = 0;
    for (let num = minVal; num <= maxVal; num++) {
        fullRangeSum += num;
    }

    let currentSum = 0;
    for (let i = 0; i < nums.length; i++) {
        currentSum += nums[i];
    }
    return fullRangeSum - currentSum;
}

let missingNumber = 55;
let arr = [];

for (let i = 1; i <= 100; i++) {
    if (i !== missingNumber) {
        arr[arr.length] = i;
    }
}


// let arr = [10, 11, 12, 13, 14, 15, 16, 17, 19, 20];
// let arr = [113, 114, 115, 116, 117, 118, 120];
console.log("Input:", arr); console.log(findMissingNumber(arr));






// 8. Capitalize the First Letter of Each Word

function capitalizeWords(text) {
    let result = "";

    for (let i = 0; i < text.length; i++) {
        if (i == 0 || text[i - 1] == " ") {
            result += text[i].toUpperCase();
        } else {
            result += text[i];
        }
    }

    return result;
}

let inputText = "hello world from javascript";
// let inputText = "my name is shams"
console.log("Input:", inputText); console.log(capitalizeWords(inputText));






// 9. Checks if two strings are anagrams

function isAnagram(a, b) {
    if (a.length !== b.length) {
        return false;
    }

    for (let i = 0; i < a.length; i++) {
        let letter = a[i];
        let countA = 0;
        let countB = 0;

        for (let j = 0; j < a.length; j++) {
            if (a[j] === letter) {
                countA++;
            }
        }

        for (let j = 0; j < b.length; j++) {
            if (b[j] === letter) {
                countB++;
            }
        }

        if (countA !== countB) {
            return false;
        }
    }

    return true;
}

let s1 = "listen"; let s2 = "silent";
// let s1 = "hello"; let s2 = "world";
console.log("Input:", "s1 =", s1 + ",", "s2 =", s2);
console.log("Output:", isAnagram(s1, s2));






// 10. Chunk an Array

function chunkArray(arr, size) {
    let groups = [];
    let current = [];

    for (let i = 0; i < arr.length; i++) {
        current[current.length] = arr[i];

        if (current.length === size || i === arr.length - 1) {
            groups[groups.length] = current;
            current = [];
        }
    }

    return groups;
}

let array = [1, 2, 3, 4, 5, 6, 7];
let chunkSize = 3;
// let array = [1, 2, 3, 4, 5, 6, 7, 8];
// let chunkSize = 2;
console.log("Input:", array ,"chunkSize =", chunkSize );
console.log(chunkArray(array, chunkSize));






// 11. Find a Pair of Numbers that Sum to a Target Value

function findPair(arr, target) {
    for (let i = 0; i < arr.length; i++) {
        for (let j = i + 1; j < arr.length; j++) {
            let first = arr[i];
            let second = arr[j];

            if (first + second === target) {
                return [first, second];
            }
        }
    }

    return null;
}

let nums = [10, 5, 2, 7, 8, 3];
let goal = 10;
// let nums = [2, 5, 3, 6, 8, 3];
// let goal = 8;
// let nums = [-10, -6, 2, -4, 8, 3];
// let goal = -10;

console.log("Input:", "nums =", nums, "goal =", goal);
console.log("Output:", findPair(nums, goal));







// 12. rotates the array elements to the left by n positions.

function rotateLeft(arr, n) {
    if (arr.length === 0) {
        return [];
    }

    for (let step = 0; step < n; step++) {
        let first = arr[0];

        for (let i = 0; i < arr.length - 1; i++) {
            arr[i] = arr[i + 1];
        }

        arr[arr.length - 1] = first;
    }

    return arr;
}

let nums1 = [1, 2, 3, 4, 5];
let count = 2;
// let Nums = [-3, 4, 5, 6, 8 ,10];
// let count = 4;
console.log("Input:", "nums1 =", nums1, "count =", count);
console.log("Output:", rotateLeft(nums1, count));







// 13.Finds common elements between two arrays

function intersection(arr1, arr2) {
    let common = [];

    for (let i = 0; i < arr1.length; i++) {
        for (let j = 0; j < arr2.length; j++) {
            if (arr1[i] === arr2[j]) {
                let exists = false;

                for (let k = 0; k < common.length; k++) {
                    if (common[k] === arr1[i]) {
                        exists = true;
                        break;
                    }
                }

                if (!exists) {
                    common[common.length] = arr1[i];
                }

                break;
            }
        }
    }

    return common;
}


let firstArray = [1, 2, 3, 4];
let secondArray = [3, 4, 5, 6];
// let firstArray = [10, 5, 5, 2, 4];
// let secondArray = [3, 10, 10, 5, 1];
console.log("Input:", "firstArray =", firstArray, "secondArray =",secondArray);
console.log("Output:", intersection(firstArray, secondArray));





// 14. Counts how many times each character appears in a string

function countChars(text) {
    let frequency = {};

    for (let i = 0; i < text.length; i++) {
        let char = text[i].toLowerCase();

        if (char === " ") {
            continue;
        }

        if (frequency[char] !== undefined) {
            frequency[char] = frequency[char] + 1;
        } else {
            frequency[char] = 1;
        }
    }

    return frequency;
}

let word = "hello";
// let word = "Engineering";
console.log("Input:", word);
console.log("Output:", countChars(word));





// 15. Flattens a nested array into a single array

function flattenArray(arr) {
    let flattened = [];

    for (let i = 0; i < arr.length; i++) {
        let value = arr[i];

        if (Array.isArray(value)) {
            let innerFlat = flattenArray(value);

            for (let j = 0; j < innerFlat.length; j++) {
                flattened[flattened.length] = innerFlat[j];
            }
        } else {
            flattened[flattened.length] = value;
        }
    }

    return flattened;
}

let inputArray = [1, [2, 3], [4, [5, 6]]];
// let inputArray = [1, [2, [3, 2,[4 ,5 ,8 ]], 3]];
console.log("Input:", "inputArray =", inputArray);
console.log("Output:",flattenArray(inputArray));










// 16. Find the Longest Word in a Sentence

function findLongestWord(text) {
    let word = "";
    let longest = "";

    for (let i = 0; i < text.length; i++) {
        let char = text[i];

        if (char !== " ") {
            word = word + char;
        } else {
            if (word.length > longest.length) {
                longest = word;
            }
            word = "";
        }
    }

    if (word.length > longest.length) {
        longest = word;
    }

    return longest;
}

let text1 = "The quick brown fox jumped over the lazy dog";
console.log("Input:", text1);
console.log("Output:",findLongestWord(text1));









// 17. Find the Most Frequent Element in an Array

function findMostFrequent(array) {
    let mostFrequent = null;
    let maxCount = 0;

    for (let i = 0; i < array.length; i++) {
        let currentCount = 0;

        for (let j = 0; j < array.length; j++) {
            if (array[j] === array[i]) {
                currentCount = currentCount + 1;
            }
        }

        if (currentCount > maxCount) {
            maxCount = currentCount;
            mostFrequent = array[i];
        }
    }

    return mostFrequent;
}


let numbers1 = [1, 2, 3, 2, 2, 4, 5, 2];
console.log("Input:", numbers1);
console.log("Output:", findMostFrequent(numbers1));

let letters = ["a", "b", "c", "a", "b", "a"];
console.log("Input:", letters);
console.log("Output:", findMostFrequent(letters));

// let numbers2 = [6, 2, 3, 6, 2, 4, 6, 2];
// console.log("Output:", findMostFrequent(numbers2));

// let letters2 = ["a", "c", "c", "a", "b", "c"];
// console.log("Output:", findMostFrequent(letters2));







// 18. Sort an Array of Objects by a Property

function sortByAge(array) {
    let validUsers = [];

    for (let i = 0; i < array.length; i++) {
        if (array[i].age >= 0) {
            validUsers[validUsers.length] = array[i];
        }
    }

    for (let i = 0; i < validUsers.length; i++) {
        for (let j = i + 1; j < validUsers.length; j++) {
            if (validUsers[j].age < validUsers[i].age) {
                let sortAge = validUsers[i];
                validUsers[i] = validUsers[j];
                validUsers[j] = sortAge;
            }
        }
    }

    return validUsers;
}

let users = [
    { name: "Alice", age: 30 },
    { name: "Bob", age: 25 },
    { name: "Charlie", age: 35 }
];

console.log("Input:", users);
console.log("Output:", sortByAge(users));






// 19. Find the First Non-Repeating Character
function firstNonRepeatingChar(text) {
    for (let i = 0; i < text.length; i++) {
        let currentChar = text[i];

        if (text.indexOf(currentChar) === text.lastIndexOf(currentChar)) {
            return currentChar;
        }
    }

    return null;
}

let firstIn = "swiss";
console.log("Input:", firstIn); console.log("Output:", firstNonRepeatingChar(firstIn));

let secondIn = "aabbcc";
console.log("Input:", secondIn);  console.log("Output:", firstNonRepeatingChar(secondIn));




// 20. Symmetric Difference of Two Arrays
function symmetricDifference(arr1, arr2) {
    let result = [];

    for (let i = 0; i < arr1.length; i++) {
        let found = false;

        for (let j = 0; j < arr2.length; j++) {
            if (arr1[i] === arr2[j]) {
                found = true;
                break;
            }
        }

        if (!found) {
            result[result.length] = arr1[i];
        }
    }

    for (let i = 0; i < arr2.length; i++) {
        let found = false;

        for (let j = 0; j < arr1.length; j++) {
            if (arr2[i] === arr1[j]) {
                found = true;
                break;
            }
        }

        if (!found) {
            result[result.length] = arr2[i];
        }
    }

    return result;
}

let input1 = [1, 2, 3];
let input2 = [3, 4, 5];
// let input1 = [6, 1, 2, 4, 5 ];
// let input2 = [5, 4, 6];
console.log("Input:", input1, input2); console.log("Output:", symmetricDifference(input1, input2));
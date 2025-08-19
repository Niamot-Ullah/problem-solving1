// Problem 1: Reverse a String
// Write a function that takes a string and returns it reversed.
const reverseString = (str) => {
  return str.split("").reverse().join("");
};

// Problem 2: Count Vowels in a String
// Write a function that counts how many vowels (a, e, i, o, u) are in a given string.
const countVowels = (str) => {
  const vowel = "aeiouAEIOU";
  let count = 0;
  for (let s of str) {
    if (vowel.includes(s)) {
      count++;
    }
  }
  return count;
};

// Problem 3: Check for Palindrome
// Write a function that checks if a string is a palindrome (reads the same forward and backward).
const isPalindrome = (str) => {
  const reversedStr = str.split("").reverse().join("");
  if (reversedStr === str) return true;
  return false;
};

// Problem 4: Find the Maximum Number
// Write a function that takes an array of numbers and returns the largest number.
const findLargest = (arr) => {
  const max = Math.max(...arr);
  return max;
};

// Problem 5: Remove Duplicates from an Array
// Write a function that removes all duplicate numbers from an array.
const removeDup = (arr) => {
  return arr.filter((value, index) => arr.indexOf(value) === index);
};

// Problem 6: Sum of All Numbers in an Array
// Write a function that returns the sum of all numbers in an array.
const totalValue = (array) => {
  let sum = 0;
  for (const arr of array) {
    sum = arr + sum;
  }
  return sum;
};

// Problem 7: Find Even Numbers in an Array
// Write a function that returns all even numbers from a given array.
const evenNumber = (array) => {
  let number = [];
  for (let arr of array) {
    if (arr % 2 === 0) {
      number.push(arr);
    }
  }
  return number;
};

// Problem 8: Capitalize First Letter of Each Word
// Write a function that capitalizes the first letter of each word in a string.
const capitalizeWord = (word) => {
  return word.charAt(0).toUpperCase() + word.slice(1);
};

// Problem 9: Find the Factorial of a Number
// Write a function that calculates the factorial of a number using a loop.
const factorial = (number) => {
  let result = 1;
  for (let i = 1; i <= number; i++) {
    result *= i;
  }
  return result;
};

// Problem 10: PingPong Challenge
// Write a function that prints numbers from 1 to 20.
function pingPong(n) {
  if (n % 3 === 0 && n % 5 === 0) {
    return "PingPong";
  } else if (n % 3 === 0) {
    return "Ping";
  } else if (n % 5 === 0) {
    return "Pong";
  } else {
    return n;
  }
}

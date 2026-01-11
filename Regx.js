// 1. Check if a string contains only digits
var onlyDigitsRegex = /^\d+$/;
testRegex(onlyDigitsRegex, "12345", "Contains only digits");
testRegex(onlyDigitsRegex, "123a5", "Contains only digits");


// 2. Validate an Email - Valid email with @ and a domain.
var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
testRegex(emailRegex, "test@example.com", "Validate Email");
testRegex(emailRegex, "invalid-email", "Validate Email");


// 3. Validate 10-digit Phone Number- Exactly 10 digits.
var phoneRegex = /^\d{10}$/;
testRegex(phoneRegex, "1234567890", "Validate 10-digit Phone Number");
testRegex(phoneRegex, "12345", "Validate 10-digit Phone Number");


// 4. Find All Numbers in a String - \d+ finds all numbers.
var numbersInStringRegex = /\d+/g; //  global search
const TxtWithNumbers = "User ID 101 has 42 badges.";
const FoundNumbers = textWithNumbers.match(numbersInStringRegex);
console.log(`Find All Numbers: "${textWithNumbers}" -> [${foundNumbers}]`);


// 5. Replace Multiple Spaces with One -Collapses extra spaces.
var multipleSpacesRegex = /\s+/g;
var spacedString = "This   string  has   extra spaces.";
var singleSpacedString = spacedString.replace(multipleSpacesRegex, ' ');
console.log(`Replace Multiple Spaces: "${spacedString}" -> "${singleSpacedString}"`);


// 6. Check if String Starts with "Hello" -^ anchors to start.
var startsWithHelloRegex = /^Hello/;
testRegex(startsWithHelloRegex, "Hello World", 'Starts with "Hello"');
testRegex(startsWithHelloRegex, "world Hello", 'Starts with "Hello"');


// 7. Check if String Ends with ".com" ✔ $ anchors to end.
const endsWithComRegex = /\.com$/;
testRegex(endsWithComRegex, "website.com", 'Ends with ".com"');
testRegex(endsWithComRegex, "website.org", 'Ends with ".com"');


// 8. Extract All Words ✔ Matches each word.
const wordsRegex = /\b\w+\b/g; 
const sentence = "Extract all the words from this sentence.";
const words = sentence.match(wordsRegex);
console.log(`Extract All Words: [${words.join(', ')}]`);


// 9. Replace All Vowels with 
const vowelsRegex = /[aeiou]/gi;
const originalText = "JavaScript Regex Examples";
const redactedText = originalText.replace(vowelsRegex, '*');
console.log(`Replace Vowels: "${originalText}" -> "${redactedText}"`);


// 10. Validate Password (≥6 Characters) ✔ At least 6 characters.
const passwordLengthRegex = /^.{6,}$/; // . matches any character, {6,} means 6 or more times
testRegex(passwordLengthRegex, "abcde", "Validate Password (≥6 Chars)");
testRegex(passwordLengthRegex, "abcdef", "Validate Password (≥6 Chars)");


// 11. Only Letters ✔ Letters only; no numbers or spaces.
const onlyLettersRegex = /^[a-zA-Z]+$/;
testRegex(onlyLettersRegex, "HelloWorld", "Only Letters");
testRegex(onlyLettersRegex, "Hello World", "Only Letters");
testRegex(onlyLettersRegex, "Hello123", "Only Letters");


// 12. Extract Hashtags  Finds all # words.
const hashtagsRegex = /#\w+/g;
const tweet = "Learning #JavaScript!";
const hashtags = tweet.match(hashtagsRegex);
console.log(`Extract Hashtags: [${hashtags}]`);


// 13. Contains At Least One Digit-Checks for any number.
const containsDigitRegex = /\d/;
testRegex(containsDigitRegex, "abc123def", "Contains At Least One Digit");
testRegex(containsDigitRegex, "abcdef", "Contains At Least One Digit");


// 14. Contains At Least One Uppercase Letter
const containsUppercaseRegex = /[A-Z]/;
testRegex(containsUppercaseRegex, "helloWorld", "Contains At Least One Uppercase Letter");
testRegex(containsUppercaseRegex, "helloworld", "Contains At Least One Uppercase Letter");


// 15. Contains At Least One Lowercase Letter 
const containsLowercaseRegex = /[a-z]/;
testRegex(containsLowercaseRegex, "HELLOWORLD", "Contains At Least One Lowercase Letter");
testRegex(containsLowercaseRegex, "HELLOworld", "Contains At Least One Lowercase Letter");


// 16. Contains At Least One Special Character- symbols like @ or #.
const containsSpecialCharRegex = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]+/;
testRegex(containsSpecialCharRegex, "password123!", "Contains At Least One Special Character");
testRegex(containsSpecialCharRegex, "password123", "Contains At Least One Special Character");


// 17. Validate Date (DD/MM/YYYY) -Day/Month/Year format.
// A simple structural regex (doesn't validate actual valid dates like 31/02)
const dateRegex = /^\d{2}\/\d{2}\/\d{4}$/;
testRegex(dateRegex, "25/12/2023", "Validate Date (DD/MM/YYYY)");
testRegex(dateRegex, "12-25-2023", "Validate Date (DD/MM/YYYY)");


// 18. Find Words Starting with a Capital Letter-start with an uppercase.
const capitalWordRegex = /\b[A-Z]\w*\b/g;
const capitalSentence = "The Quick Brown Fox Jumps.";
const capitalWords = capitalSentence.match(capitalWordRegex);
console.log(`Words Starting with Capital: [${capitalWords}]`);


// 19. Remove Non-Alphanumeric Characters-only letters, numbers,space.
const nonAlphanumericRegex = /[^a-zA-Z0-9\s]/g;
const messyString = "Clean this! string@ with symbols#.";
const cleanString = messyString.replace(nonAlphanumericRegex, '');
console.log(`Remove Non-Alphanumeric Chars: "${messyString}" -> "${cleanString}"`);












// Validation Checks (True/False)

// 1. Check if a string contains only digits
const str1 = "12345";
const onlyDigits = /^\d+$/.test(str1);
console.log(`"${str1}" contains only digits: ${onlyDigits}`); // Output: true


// 2. Validate an Email
const str2 = "test@example.com";
const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(str2);
console.log(`"${str2}" is a valid email: ${isValidEmail}`); // Output: true


// 3. Validate 10-digit Phone Number (Exactly 10 digits)
const str3 = "1234567890";
const isValidPhone = /^\d{10}$/.test(str3);
console.log(`"${str3}" is a valid 10-digit number: ${isValidPhone}`); // Output: true


// 6. Check if String Starts with "Hello"
const str4 = "Hello World";
const startsWithHello = /^Hello/.test(str4);
console.log(`"${str4}" starts with 'Hello': ${startsWithHello}`); // Output: true


// 7. Check if String Ends with ".com"
const str5 = "website.com";
const endsWithCom = /\.com$/.test(str5);
console.log(`"${str5}" ends with '.com': ${endsWithCom}`); // Output: true


// 10. Validate Password (≥6 Characters)
const str6 = "myP@sswOrd";
const isLongEnough = /^.{6,}$/.test(str6);
console.log(`"${str6}" is 6+ characters long: ${isLongEnough}`); // Output: true


// 11. Only Letters (No numbers or spaces)
const str7 = "HelloWorld";
const onlyLetters = /^[a-zA-Z]+$/.test(str7);
console.log(`"${str7}" contains only letters: ${onlyLetters}`); // Output: true


// 13. Contains At Least One Digit
const str8 = "abc123def";
const hasDigit = /\d/.test(str8);
console.log(`"${str8}" has a digit: ${hasDigit}`); // Output: true


// 14. Contains At Least One Uppercase Letter
const str9 = "helloWorld";
const hasUppercase = /[A-Z]/.test(str9);
console.log(`"${str9}" has an uppercase letter: ${hasUppercase}`); // Output: true


// --- Extraction and Replacement Operations ---

// 4. Find All Numbers in a String
const textWithNumbers = "User ID 101 has 42 badges.";
const foundNumbers = textWithNumbers.match(/\d+/g); // Finds all matches globally ('g' flag)
console.log(`Numbers found in string: [${foundNumbers}]`); // Output: [101, 42]


// 5. Replace Multiple Spaces with One
const spacedString = "This   string  has   extra spaces.";
const singleSpacedString = spacedString.replace(/\s+/g, ' ');
console.log(`String with single spaces: "${singleSpacedString}"`);


// 8. Extract All Words
const Sentence = "Extract all the words from this sentence.";
const Words = sentence.match(/\b\w+\b/g);
console.log(`Extracted words: [${words.join(', ')}]`);


// 9. Replace All Vowels with *
const OriginalText = "JavaScript Regex Examples";
const RedactedText = originalText.replace(/[aeiou]/gi, '*');
console.log(`Vowels replaced with '*': "${redactedText}"`);


// 12. Extract Hashtags
const Tweet = "Learning #JavaScript #Regex is fun!";
const Hashtags = tweet.match(/#\w+/g);
console.log(`Extracted hashtags: [${hashtags}]`);


// 19. Remove Non-Alphanumeric Characters (Keeps letters, numbers, and spaces)
const MessyString = "Clean this! string@ with symbols#.";
const CleanString = messyString.replace(/[^a-zA-Z0-9\s]/g, '');
console.log(`Cleaned string: "${cleanString}"`);

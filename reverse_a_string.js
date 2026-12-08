function reverseString(word) {

    let result = "";
    for(const char of word){
        result = char + result;
    }
    
    return result;
}

function isPalindrome(word) {
    const words = word.toLowerCase();

    const result = reverseString(words)

    return(words === result);
    
}

console.log(isPalindrome("Madam"));
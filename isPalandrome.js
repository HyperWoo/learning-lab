function isPalindrome(word) {
    const words = word.toLowerCase();
    let reverse = "";

    for(const char of words){
        reverse = char + reverse;
    }

    return(words === reverse);
    
}

console.log(isPalindrome("Madam"));
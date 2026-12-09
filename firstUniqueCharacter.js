function firstUniqueChar(s) {
    const freq = {};

    for(const char of s){
        if(freq[char] == undefined){
            freq[char] = 1
        } else {
            freq[char] = freq[char] + 1;
        }
    }

    for(const char of s){
        if(freq[char] == 1){
            return char
        }
    }
    return null

}

console.log(firstUniqueChar("leetcode"));
console.log(firstUniqueChar("aabbcdd"));
console.log(firstUniqueChar("aabb"));
console.log(firstUniqueChar("321"));
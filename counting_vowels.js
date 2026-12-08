function count_vowels(word) {

const vowels = "aeiou"
const words = word.toLowerCase();
  let count = 0;
  for (const char of words) {
    if (vowels.includes(char)) {
      count++;
    }
  }

  return count;
}

const word = "JavaScript";

console.log(count_vowels(word));

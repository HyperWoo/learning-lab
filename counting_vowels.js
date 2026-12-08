function count_vowels(word) {
  let count = 0;
  for (const char of word) {
    if (
      char === "a" ||
      char === "e" ||
      char === "i" ||
      char === "o" ||
      char === "u"
    ) {
      count++;
    }
  }

  return count;
}

const word = "JavaScript";

console.log(count_vowels(word));

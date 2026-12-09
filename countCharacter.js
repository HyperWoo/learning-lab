function countCharacters(word) {
  const frequency = {};

  for (const char of word) {
    if (frequency[char] === undefined) {
      frequency[char] = 1;
    } else {
      frequency[char]++;
    }
  }

  return frequency;
}

console.log(countCharacters("banana"));

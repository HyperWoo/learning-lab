function countEven(numbers) {
    let count = 0;

    for(const number of numbers){
        if(number%2 === 0){
            count++;
        }
    }

    return count;
    
}

console.log(countEven([]));
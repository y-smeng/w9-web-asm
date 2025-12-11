let array = [85, 90, 78, 92];
function calculateAverage(array) {
    let total = 0;
    for (let i = 0; i < array.length; i++) {
        total += array[i];
    }
    let average = total / array.length;
    return average;
}

console.log("Average grade:", calculateAverage(array));
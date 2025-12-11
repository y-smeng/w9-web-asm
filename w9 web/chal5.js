let text = "hello world"
function countwords(text) {
    let words = text.split(" ");
    return words.length;
}
console.log(countwords(text));
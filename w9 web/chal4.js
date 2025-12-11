let text = "hello world"
let char = 'o'
function countCharacter(text, char) {
    let count = 0; 
    for (let i = 0; i < text.length; i++) {
        if (text[i] === char) {
            count++; 
        }
    }
    return count; 
}   
console.log(countCharacter(text, char));

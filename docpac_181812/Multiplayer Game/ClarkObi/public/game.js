//player1guess=placeholder
//player2guess=placeholder
coinvalue=Math.floor(Math.random()*100)
if (coinvalue<=49&&coinvalue>=1) {
//heads
console.log('Heads!');
}if (49<coinvalue&&coinvalue<=98) {
//tails
console.log('Tails!');
} if (coinvalue==99||coinvalue==0) {
//middle
console.log('Middle!');
}

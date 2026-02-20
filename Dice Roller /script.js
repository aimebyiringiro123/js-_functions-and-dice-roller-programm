function rollDice(){
    const numOfDice = document.getElementById("numOfDice").value;
    const diceResult = document.getElementById("diceResult");
    const diceImage = document.getElementById("diceImage");

    const values = [];
    const images = [];

    for(let i = 0; i < numOfDice; i++){
        const value = Math.floor(Math.random() * 6) + 1;
        values.push(value);
        images.push(`<img src = "image/dice ${value}.png" alt="dice ${value}">`);
    }
    diceResult.textContent = `you rolled: ${values.join(", ")}`;
    diceImage.innerHTML = images.join(" ");
}
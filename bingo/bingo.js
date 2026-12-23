const ROW = 5;
const COL = 5;

const bingoCon = document.querySelector("#bingoCon");
const BINGO = "BINGO";

function makeTable(){

    let numbers = Array.from({length: 100}, (v, i)=>i).sort(()=>Math.random()-0.5);
    let bingo = document.createElement('div');
    bingo.className = "bingo";

    let topRow = document.createElement('tr');
    topRow.className = "bingo-row";
    [...BINGO].forEach((letter)=>{
        let div = document.createElement('div');
        div.textContent = letter;
        div.className = "bingo-block";
        topRow.appendChild(div);
    });
    bingo.appendChild(topRow);

    for (let j = 0; j < ROW; j++) {
        let row = document.createElement('div');
        row.className = "bingo-row";
        for (let i = 0; i < COL; i++) {
            let div = document.createElement('div');
            div.className = "bingo-block";
            let number = numbers.splice(Math.floor(Math.random() * numbers.length), 1)[0];
            div.textContent = number;
            row.appendChild(div);
        }
        bingo.appendChild(row);
    }


    bingoCon.appendChild(bingo);
}


window.onload = function(){
    for (let index = 0; index < 20; index++) {
        makeTable();
    }
}
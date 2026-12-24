const ROW = 5;
const COL = 5;

const bingoCon = document.querySelector("#bingoCon");
const BINGO = "BINGO";

const IMG = [
    "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjvSFOinpVxSDBbFbg9X6r8tUHQ2_XvUIcNWy0ZjgZV5XBcnMcUkyy5qiFEwjTh-f9p1hNOOgNCgUHeUrAJ30sKjVFkHBjaieWnIKTL030KSHgWtqlv_zbnlQRgYa4lL5SbBQEfDkARkyT9/w1200-h630-p-k-no-nu/christmas_dance_tonakai_santa.png",
    "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhFuqyxD0UQr5S23_e558HFwjzTadW9ZkP-Q2kLOfsSlRPlZa0fXufMkIPN4wyr6eHOMfH1ygNu262oUMTlfTnFhW628NzH1rMz_2_qFhRds-r3KsVXW3077b8Qm95hmd8QDQYGdyp-Are3/s800/christmas_santa_girl.png",
    "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhqtDlgF4-6Q3NZg7EdCfxNDVprHZ1kdBmAIXWRf97-zqsKl2e9pkV56tMPQhf0G30OjIzhKixRLajGxUZOxCdg37ZUCS39BlRmWQ5g3-h7QeYN5Q2O4LcI9Ur7eZXXwADm61rZAHNbwGxD/s450/christmas_mask_santa_tonakai.png"
]

function makeTable(index){

    let numbers = Array.from({length: 99}, (v, i)=>i+1).sort(()=>Math.random()-0.5);
    let bingo = document.createElement('div');
    bingo.className = "bingo";

    let img = document.createElement('img');
    img.className = "background";
    img.src = IMG[index % 3];
    bingo.appendChild(img);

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
    for (let index = 0; index < 50; index++) {
        makeTable(index);
    }
}
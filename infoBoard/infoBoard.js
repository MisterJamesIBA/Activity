const MONTH = [
    "./img/month/month01_january.png",
    "./img/month/month02_february.png",
    "./img/month/month03_march.png",
    "./img/month/month04_april.png",
    "./img/month/month05_may.png",
    "./img/month/month06_june.png",
    "./img/month/month07_july.png",
    "./img/month/month08_august.png",
    "./img/month/month09_september.png",
    "./img/month/month10_october.png",
    "./img/month/month11_november.png",
    "./img/month/month12_december.png",
];

const WEEK = [
    "./img/week/week1_sunday.png",
    "./img/week/week2_monday.png",
    "./img/week/week3_tuesday.png",
    "./img/week/week4_wednesday.png",
    "./img/week/week5_thursday.png",
    "./img/week/week6_friday.png",
    "./img/week/week7_saturday.png",
];

const ZERO = "./img/date/number_0.png";
const ONE = "./img/date/number_1.png";
const TWO = "./img/date/number_2.png";
const THREE = "./img/date/number_3.png";
const FOUR = "./img/date/number_4.png";
const FIVE = "./img/date/number_5.png";
const SIX = "./img/date/number_6.png";
const SEVEN = "./img/date/number_7.png";
const EIGHT = "./img/date/number_8.png";
const NINE = "./img/date/number_9.png";

const NUMBER = [
    ZERO, ONE, TWO, THREE, FOUR, FIVE, SIX, SEVEN, EIGHT, NINE
];

window.onload = function(){

    let monthImg = document.querySelector("#monthImg");
    let weekImg = document.querySelector("#weekImg");

    let tensPlace = document.querySelector("#tensPlace");
    let onesPlace = document.querySelector("#onesPlace");



    let date = new Date();

    let day = date.getDate();
    console.log(day);

    let tens = Math.floor(day / 10);
    let ones = day % 10;

    console.log(tens);
    console.log(ones);

    tensPlace.src = NUMBER[tens];
    onesPlace.src = NUMBER[ones];

    // get day of week
    let dayOfWeekIndex = date.getDay();
    weekImg.src = WEEK[dayOfWeekIndex];

    // get month and show month image
    let mIndex = date.getMonth();
    monthImg.src = MONTH[mIndex];

    // canvas
    let canvas = document.querySelector('canvas');
    let ctx = canvas.getContext('2d');

    canvas.width = window.innerWidth;
    canvas.height = window.innerWidth;

    let flowers = [];

    for(let i = 0; i < 10; i++){
        flowers.push({
            x: Math.floor(Math.random() * canvas.width),
            y: Math.floor(Math.random() * canvas.width),
            rot: Math.floor(Math.random() * 360)
        });
    }

    function anim(){
        flowers.forEach(flower => {
            ctx.clearRect(0, 0, innerWidth, innerHeight);
            ctx.arc(flower.x, flower.y, flower.rot, 0, 2 * Math.PI);
        });
    }

    document.requestAnimationFrame(anim);


}
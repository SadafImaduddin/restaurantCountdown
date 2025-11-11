
function openCountdown(){
    const openDate = new Date('March 01, 2026 06:00');
    const now = new Date();
    const diff = openDate - now;


    const msInSec = 1000;
    const msInMin = 60 * 1000;
    const msInHour = 60 * msInMin;
    const msInDay = 24 * msInHour;
    
    const displayDays = Math.floor(diff / msInDay);
    document.querySelector('.days').textContent = displayDays;

    const displayHours = Math.floor((diff % msInDay) / msInHour);
    document.querySelector('.hours').textContent = displayHours;

    const displayMins = Math.floor((diff % msInHour) / msInMin);
    document.querySelector('.minutes').textContent = displayMins;

    const displaySec = Math.floor((diff % msInMin) / msInSec);
    document.querySelector('.seconds').textContent = displaySec;

    if(diff <= 0){
        document.querySelector('.days').textContent = 0;
        document.querySelector('.hours').textContent = 0;
        document.querySelector('.minutes').textContent = 0;
        document.querySelector('.seconds').textContent = 0;
        clearInterval(timeID);
        Grandopening();
        creatButton();
    }
    
}

const timeID = setInterval(openCountdown, 1000);

function Grandopening(){
    document.querySelector('.header_item').textContent = 'We are Open!!!';   
    
    const text =  document.querySelectorAll('h4');
    text.forEach(function(item){
        item.textContent = '';
    })
    const number = document.querySelectorAll('.opened');
    number.forEach(function(item){
        item.textContent = '';
    })

    document.querySelector('.openDate').textContent = '';
}

function creatButton(){
    const btn = document.querySelector('.btn');
    const menubtn = document.createElement('button');
    const reserve = document.createElement('button');
    menubtn.type = 'button';
    reserve.type = 'button';
    menubtn.textContent = 'View menu';
    reserve.textContent = 'Reserve your table';
    menubtn.classList.add('menubutton');
    reserve.classList.add('menubutton');
    btn.appendChild(menubtn);
    btn.appendChild(reserve);
}
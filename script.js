let days=document.getElementById("date");
let hour=document.getElementById("hour");
let min=document.getElementById("minute");
let sec=document.getElementById("seconds");

const timeformat=(time)=>{
    return time <10? `0${time}`:time;
}

const updatecountdown=(targetdate)=>{
    const currenttime=new Date();
    const timedifference=targetdate - currenttime;

    let calsec=Math.floor(timedifference/1000)%60;
    let calmin=Math.floor(timedifference/1000/60)%60;
    let calhour=Math.floor(timedifference/1000/60/60)%24;
    let calday=Math.floor(timedifference/1000/60/60/24);
    

     days.textContent=timeformat(calday);
     hour.textContent=timeformat(calhour);
     min.textContent=timeformat(calmin);
     sec.textContent=timeformat(calsec);

   
}


const countdown= (targetdate)=>{
    setInterval(()=> updatecountdown(targetdate),1000);
}

const targetdate=new Date("September 20 2025 07:00");
countdown(targetdate);
const  body = document.querySelector("body"),

    mode = document.querySelector(".mode"),
    hourhand = document.querySelector(".hour"),
    minuthand =  document.querySelector(".minute"),
    secondhand = document.querySelector(".second"),
    modeswitch = document.querySelector(".mode-switch");

    modeswitch.addEventListener("click",function(){
        body.classList.toggle("dark_mod")
    })

const updateTime = () => {
    let date = new Date(),
    hrToDeg = (date.getHours() / 12) * 360;
    minToDeg = (date.getMinutes() / 60) * 360;
    secToDeg = (date.getSeconds() / 60) * 360;

    hourhand.style.transform = `rotate(${hrToDeg}deg)`;
    minuthand.style.transform = `rotate(${minToDeg}deg)`;
    secondhand.style.transform = `rotate(${secToDeg}deg)`;
}

    setInterval(updateTime, 1000)


    updateTime()
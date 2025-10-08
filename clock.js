
setInterval(clock, 1000)

const handhr=document.querySelector(".hour")
const handmin = document.querySelector(".min")
const handsec = document.querySelector(".second")

function clock(){

    const currentDate= new Date()
    const secRatio = currentDate.getSeconds() / 60;
    const minRatio = (secRatio + currentDate.getMinutes()) / 60;
    const hurRatio = (minRatio + currentDate.getHours()) / 12;

    setRotate(handhr,hurRatio)
    setRotate(handmin,minRatio)
    setRotate(handsec,secRatio)
}
function setRotate(ele,rotation){
 ele.style.setProperty('--rotation',rotation * 360)
}
clock()
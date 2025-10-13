
setInterval(clock, 1000)

const handhr = document.querySelector(".hour")
const handmin = document.querySelector(".min")
const handsec = document.querySelector(".second")
const digitalHand = document.querySelector(".box")

function clock() {

    const currentDate = new Date()
    // console.log(typeof currentDate); 
    
    let seconds = currentDate.getSeconds();
    let minutes = currentDate.getMinutes();
    let hours = currentDate.getHours();


    const secRatio = currentDate.getSeconds() / 60;
    const minRatio = (secRatio + currentDate.getMinutes()) / 60;
    const hurRatio = (minRatio + currentDate.getHours()) / 12;

    setRotate(handhr, hurRatio)
    setRotate(handmin, minRatio)
    setRotate(handsec, secRatio)
    updateClock(hours, minutes, seconds);
}



function setRotate(ele, rotation) {
    ele.style.setProperty('--rotation', rotation * 360)
}

function updateClock(hours,minutes,seconds) {
    let setDigital = (n) => (n < 10 ? "0" + n : n);
    let  add = hours >= 12 ? "PM" : "AM";
    let displayHour = hours % 12 || 12;
    digitalHand.textContent = `${setDigital(displayHour)}:${setDigital(minutes)}:${setDigital(seconds)} ${add}`;
          
 
   
}
clock()


const menu = document.getElementById('menu');

  window.addEventListener('contextmenu', function(e) {
    e.preventDefault();

   
    menu.style.top = e.pageY + 'px';
    menu.style.left = e.pageX + 'px';
    menu.style.display = 'block';
  });

  window.addEventListener('click', function() {
    menu.style.display = 'none';
  });


  document.getElementById('copy').addEventListener("click",()=>{


  });



  document.getElementById('').addEventListener("click",()=>{

    
  });




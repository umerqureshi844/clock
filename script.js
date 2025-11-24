let angle = 0

setInterval(() => {
    let d = new Date();
    let hTime = d.getHours();
    let mTime = d.getMinutes();
    let sTime = d.getSeconds();
 
    hrotation = 30*hTime + mTime/2;
    mrotation = 6*mTime;
    srotation = 6*sTime;
 
   hourse.style.transform = `rotate(${hrotation}deg)`;
   minut.style.transform = `rotate(${mrotation}deg)`;
   second.style.transform = `rotate(${srotation}deg)`;
},1000);

setInterval(() => {
    angle += 3.6; 
    angle %= 360;
    TimeSpeed.style.transform = `rotate(${angle}deg)`;

}, 5);

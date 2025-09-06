 let alarm = function () {
     console.log('subha hogai ');
     
     
 };
           
 setTimeout(alarm,5000); //in ms it work
 console.log('alarm is here');
 
 let alarmA = () => console.log(`subha hogai ${new Date()}`);
 let timeId = setTimeout(alarmA,1000);
 console.log(`alaram set with timerID : ${timeId}`);
 clearTimeout(timeId); //stop time
 // set interval = bar bar ek interval ke baad kam hote rhna 
let intervalID = setInterval(alarmA,1000); //show in every 1 sec 
setTimeout(() => clearInterval(intervalID),5000); //clear time in 5 sec before
 
 

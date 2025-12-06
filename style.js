const offerDate = new Date();
const currentDay = offerDate.getDate();
offerDate.setDate(currentDay + 10);
console.log(currentDay)

setInterval(offerDate , 868000)

function dadeLine (){
    const dadeLineDate = offerDate;
    const currentDate = new Date()
    
    const offerTime = (dadeLineDate-currentDate)/1000
   
    const days = Math.floor(offerTime / 86400);
    const hours = Math.floor(offerTime / 3600) % 24;
    const minutes = Math.floor(offerTime / 60) %60 ;
    const secounds = Math.floor(offerTime % 60);
    
    document.querySelector("#days").textContent=timeFormet(days)
    document.querySelector("#hours").textContent=timeFormet(hours)
    document.querySelector("#minutes").textContent=timeFormet(minutes)
    document.querySelector("#seconds").textContent=timeFormet(secounds)
    
}
dadeLine()
setInterval(dadeLine , 1000 )

function timeFormet (time){
   return time < 10 ? `0${time}` : time;
     
}
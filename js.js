


//FUNCTION TO COUNTE
function pomodoro(min,sec)
{
     minutes=min
     seconds=sec

    

     time=setInterval(()=>{
       
         if(minutes<0)
         {
           clearInterval(time)
            time=null
            document.getElementById("time").textContent=("00"+":"+"00")
            alert(" your time is done!!")
            
         }
        if(seconds==0)
         {
            minutes--;
            seconds=59;
         }
       
           if(time!==null && minutes>=0){
             if(seconds>=10){
            document.getElementById("time").textContent=(minutes+":"+seconds)
             }
             else
             {
            document.getElementById("time").textContent=(minutes+":0"+seconds)
             }
            seconds--;}
    },1000)
    
}

//ADDING EVENLISENERS TO BUTTONS
document.getElementById("pomodorobutton").addEventListener("click",()=>
    {
       
        clearInterval(time)
        time=null
        pomodoro(25,0)})
document.getElementById("shortbreakbutton").addEventListener("click",()=> {
        
    clearInterval(time)
        time=null
        pomodoro(5,0)})
document.getElementById("longbreakbutton").addEventListener("click",()=> {
        
    clearInterval(time)
        time=null
        pomodoro(30,0)})

        //function to pause the timer
        function pause()
        {
             clearInterval(time)
        time=null
        }

        document.getElementById("stopbutton").addEventListener("click",pause)

        //function to start after the pause
        function start()
        {
          pomodoro(minutes,seconds)
        }

         document.getElementById("startbutton").addEventListener("click",start)


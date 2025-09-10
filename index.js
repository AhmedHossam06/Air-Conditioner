let fanStatus = false;
let fanSpeed = 0;
let tempreature = 16;
function TurnOn(){
    if(fanStatus==false){
        fanStatus = true;
        fanSpeed = 1;
        tempreature = 16
        console.log("The Air Conditioner is opened and the fanspeed is " + fanSpeed + " and temperature is " + tempreature );

    }
}
function TurnOff(){
    if(fanStatus == true){

        fanStatus = false;
        fanSpeed = 0;
        console.log("The Air Conditioner is closed");
    }
    else{
        console.log("The Air Conditioner is already closed");
    }
}
function Temp_inc(){
    if(fanStatus==true){
        if(tempreature < 26){
            tempreature ++;
            console.log("The Air Conditioner is opened and the fanspeed is " + fanSpeed + " and temperature is " +tempreature );
        }
    }else{
        console.log("Please open the Air Conditioner first.")
    }
}
function Temp_dec(){
    if(fanStatus==true){
        if(tempreature > 16){
            tempreature --;
            console.log("The Air Conditioner is opened and the fanspeed is "+ fanSpeed +" and temperature is " +tempreature );
        }
    }else{
        console.log("Please open the Air Conditioner first.")
    }
}
function fan_toggle(){
    if(fanStatus==true){
        fanSpeed++;
        
        if(fanSpeed>3){
            fanSpeed = 1;
            
        }
        console.log("The Air Conditioner is opened and the fanspeed is " + fanSpeed + " and tempreature is " + tempreature );
    }else{
        console.log("Please open the Air Conditioner first.")
    }
}
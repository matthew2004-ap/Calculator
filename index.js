// CALCULATOR PROGRAMS
const display = document.getElementById("display");


   function appendToDisplay(input){
         display.value += input;
   }

   function backspace(){
            display.value = "";
   }

   function clearDisplayAndRefresh(){
            display.value = "";
   }
   function Calculate(){
        try{
         display.value = eval(display.value);
        }
        catch(error){
         display.value = "Error";
        }
   }
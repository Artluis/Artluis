function iden(){
let score=0;

var item1 = document.getElementById("q1").value;
 if (item1 === "PROJECT PLAN" ){score++; 
    document.getElementById('q1').style="background-color:lightgreen;"} 
 else{document.getElementById('q1').style="background-color:lightcoral;"}
 ////////////////////////////////////////////////////////
 

var item2 = document.getElementById("q2").value;
if (item2 === "WEB ROOT" || item2 === "ROOT DIRECTORY"){score++; document.getElementById('q2').style="background-color:lightgreen;"}
 else{document.getElementById('q2').style="background-color:lightcoral;"}
///////////////////////////////////////////////////////////


var item3 = document.getElementById("q3").value;
 if (item3 === "HTML"){score++;document.getElementById('q3').style="background-color:lightgreen;"} 
 else{document.getElementById('q3').style="background-color:lightcoral;"}
///////////////////////////////////////////////////////////


var item4 = document.getElementById("q4").value;
if (item4 === ".HTML"){score++;document.getElementById('q4').style="background-color:lightgreen;"} 
else{document.getElementById('q4').style="background-color:lightcoral;"}
///////////////////////////////////////////////////////////


var item5 = document.getElementById("q5").value;
 if (item5 === "<!DOCTYPE>" || item5 === "<!DOCTYPE HTML>"){score++;
    document.getElementById('q5').style="background-color:lightgreen;"} 
    else{document.getElementById('q5').style="background-color:lightcoral;"}
 ///////////////////////////////////////////////////////////


var item6 = document.getElementById("q6").value;
if (item6 === "HEADING" || item6 === "HEADINGS"){score++;
    document.getElementById('q6').style="background-color:lightgreen;"} 
else{document.getElementById('q6').style="background-color:lightcoral;"}
///////////////////////////////////////////////////////////


var item7 = document.getElementById("q7").value;
 if (item7 === "ANCHOR" || item7 === "ANCHORS"){score++;
    document.getElementById('q7').style="background-color:lightgreen;"} 
 else{document.getElementById('q7').style="background-color:lightcoral;"}
/////////////////////////////////////////////////////////// 


var item8 = document.getElementById("q8").value;
if (item8 === "<MARK>"){score++;
    document.getElementById('q8').style="background-color:lightgreen;"} 
    else{document.getElementById('q8').style="background-color:lightcoral;"}
////////////////////////////////////////////////////////


var item9 = document.getElementById("q9").value;
 if (item9 === "VOID ELEMENT" || item9 === "VOID ELEMENTS"){score++;
    document.getElementById('q9').style="background-color:lightgreen;"} 
 else{document.getElementById('q9').style="background-color:lightcoral;"}
 ///////////////////////////////////////////////////////////


var item10 = document.getElementById("q10").value;
if (item10 === "MARKUP"){score++;
    document.getElementById('q10').style="background-color:lightgreen;"} 
    else{document.getElementById('q10').style="background-color:lightcoral;"}

document.getElementById("res").innerHTML = score;
alert("Your Score is '"+score+"' !!")

}

 // GROUP 1
//Regala, Art Luis
//Pielago, Adrian M.
//Ramirez, Reyvi
//Razon, Ernest Jan
//Reyes, Jhosphine
//Rivera, Noniel
//Sagmit, Jordan


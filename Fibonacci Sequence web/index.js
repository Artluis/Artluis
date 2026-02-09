let val= document.getElementById("value")
let first=0
let second=1
let next=0
let rec= document.getElementById("record")
let recon=0
let nth_term= document.getElementById("nth")
let nthterm=1
function next_btn(){

    next=first+second
    val.innerText=next;

    first=second
    second=next
    next=first+second

nth_term.innerText=nthterm+=1
}

function save_btn(){
rec.innerText+="Fib "+nthterm+"="+second+"  \n";


}
let num=document.getElementById("number")
let count=0
let record=document.getElementById("rec")
record.scrollTop = record.scrollHeight - record.clientHeight;
function add_btn(){
num.innerText=count += 1

}

function save_btn(){
record.innerHTML+=count+" - "
count=0
num.innerText=0
}


let input = document.getElementById("input");
document.getElementById()
function append(value) {
    input.value += value;  
}
function add(value){
    input.value += value;
}

function clearall(){
    input.value = "0";

}
function del(){
    input.value = input.value.slice(0,-1);
}
function calculate(){
    try{
        input.value = eval(input.value);
    }
    catch{
        input.value = "Error";
    }}
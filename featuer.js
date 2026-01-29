function pick(val) {
    document.getElementById("inp").value += val;

}

function solve() {
    let cal = document.getElementById("inp").value;
    let add = eval(cal);
    document.getElementById("inp").value = add;
}

function clr() {
    document.getElementById("inp").value = "  ";

}

// function backspace() {
//     let display = document.getElementById('inp'); // 'display' ki jagah apni id use karein
//     let currentValue = display.value;

//     // slice(0, -1) ka matlab hai shuru se lekar second-last character tak rakho
//     display.value = currentValue.slice(0, -1);
// }ye single delete ke liye js me 
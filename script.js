"use strict";
const input = document.getElementById("inputbox");
const button = document.querySelectorAll("button");
let str = "";
for (let i = 0; i < button.length; i++) {
    const buttonelement = button[i];
    buttonelement.addEventListener("click", (e) => {
        const target = e.target;
        const value = target.innerHTML;
        if (value === "AC") {
            str = "";
        }
        else if (value === "DEL") {
            str = str.substring(0, str.length - 1);
        }
        else if (value === "=") {
            str = eval(str).toString();
        }
        else {
            str += value;
        }
        input.value = str;
    });
}

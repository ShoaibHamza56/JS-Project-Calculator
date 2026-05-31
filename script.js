const buttons = document.querySelectorAll(".button button");
const input = document.querySelector(".display");

let string = "";
let arr = Array.from(buttons);
arr.forEach(button => {
    button.addEventListener("click", (e) => {
        const value = e.target.innerHTML;

        if (value === "=") {
            try {
                string = eval(string);
                input.value = string;
            } catch (error) {
                input.value = "Error";
                string = "";
            }
        } else if (value === "AC") {
            string = "";
            input.value = string;
        } else if (value === "DEL") {
            string = string.substring(0, string.length - 1);
            input.value = string;
        } else if (value === "%") {
            const match = string.match(/(\d+\.?\d*)$/);
            if (match) {
                const num = parseFloat(match[1]);
                const percent = num / 100;
                string = string.slice(0, match.index) + percent;
                input.value = string;
            }
        } else {
            string += value;
            input.value = string;
        }
    })
});













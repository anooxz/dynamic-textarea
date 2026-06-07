var text_area = document.querySelector("#textarea"),
    typed = document.querySelector(".typed"),
    remain = document.querySelector(".remain"),
    errorMsg = document.querySelector(".error");

const maxLength = 200;

errorMsg.style.display = "none";


function maxcharacters() {

    let currentLength = text_area.value.length;

    typed.textContent = "TYPED : " + currentLength;

    remain.textContent = "REMAINING : " + (maxLength - currentLength);

    let remainingChars = maxLength - currentLength;

    if (remainingChars < 0) {
        remainingChars = 0;
    }

    remain.textContent = "REMAINING : " + remainingChars;
    
    if (currentLength >= maxLength) {
        errorMsg.style.display = "block";
    } else {
        errorMsg.style.display = "none";
    }
}

text_area.addEventListener("input", maxcharacters);

var btn = document.querySelector("button")

btn.addEventListener("click", function()
{
    alert("submited")
})
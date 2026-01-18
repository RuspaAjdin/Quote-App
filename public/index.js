const fullForm = document.querySelector(".all-form");
const quoteInfo = document.createElement("div");
quoteInfo.classList.add("quote-info");
fullForm.appendChild(quoteInfo);


fullForm.addEventListener("submit", async evnt => {
    evnt.preventDefault();
    try {
        const response = await GetQuoteApi();
    }
    catch (error) {
        DisplayError(error);
    }
})

async function GetQuoteApi() {
    const APIdata = await fetch("/new-quote");
    return (await APIdata).json()
}

function DisplayError(msg) {
    const errorDisplay = document.createElement("p");
    errorDisplay.textContent = msg;
    errorDisplay.classList.add("error-msg");

    quoteInfo.textContent = "";
    quoteInfo.style.display = "flex";
    quoteInfo.appendChild(errorDisplay);

}
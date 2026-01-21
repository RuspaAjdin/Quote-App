const fullForm = document.querySelector(".all-form");
const quoteInfo = document.querySelector(".quote-info");
const errorDisplay = document.querySelector(".error-msg");
const quoteDisplay = document.querySelector(".quote");
const authorDisplay = document.querySelector(".author");

fullForm.addEventListener("submit", async evnt => {
    evnt.preventDefault();
    try {
        const ApiData = await GetQuoteApi();
        if (ApiData.quote == undefined) {
            DisplayError(ApiData.message);
        } else {
            DisplayQuote(ApiData);
        }
    }
    catch (error) {
        DisplayError(error);
    }
})

async function GetQuoteApi() {
    const APIdata = await fetch("/new-quote");
    const data = await APIdata.json();

    return data;
}

function DisplayQuote(data) {
    const theQuote = data.quote;
    const theAuthor = data.author;

    quoteDisplay.textContent = theQuote;
    authorDisplay.textContent = "- " + theAuthor;

    quoteDisplay.classList.remove("hidden");
    authorDisplay.classList.remove("hidden");
    errorDisplay.classList.add("hidden");

    quoteInfo.classList.remove("hidden");
}

function DisplayError(msg) {
    quoteDisplay.classList.add("hidden");
    authorDisplay.classList.add("hidden");
    errorDisplay.textContent = msg;
    errorDisplay.classList.remove("hidden");
    quoteInfo.classList.remove("hidden");
}
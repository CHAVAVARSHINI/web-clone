const cards = [
    {
        image: "https://i.imgur.com/7kYz9YB.png",
        type: "Visa",
        number: "•••• 4532",
        expiry: "12/26",
        limit: "$2,500"
    },
    {
        image: "https://www.affordablecebu.com/pictures/articles/banking_4/New_BDO_ATM_back.jpg",
        type: "MasterCard",
        number: "•••• 8891",
        expiry: "08/25",
        limit: "$3,000"
    },
    {
        image: "https://images.examples.com/wp-content/uploads/2018/05/ATM-Debit-Card.jpg",
        type: "RuPay",
        number: "•••• 1120",
        expiry: "04/27",
        limit: "$1,500"
    }
];

let index = 0;

function updateCard() {
    document.getElementById("cardImage").src = cards[index].image;
    document.getElementById("type").innerText = cards[index].type;
    document.getElementById("number").innerText = cards[index].number;
    document.getElementById("expiry").innerText = cards[index].expiry;
    document.getElementById("limit").innerText = cards[index].limit;
}

function nextCard() {
    index = (index + 1) % cards.length;
    updateCard();
}

function prevCard() {
    index = (index - 1 + cards.length) % cards.length;
    updateCard();
}
function updateLimit(value) {
    document.getElementById("limitValue").innerText =
        "$" + Number(value).toLocaleString();
}


const state = {
    score:{
        playerScore: 0,
        computerScore: 0,
        scoreBox: document.getElementById("score-box"),
    },

    cardSprites:{
         avatar: document.getElementById("card-image"),
         name: document.getElementById("card-name"),
         type: document.getElementById("card-type"),
    },

    fieldCards:{
        player: document.getElementById("player-field-card"),
         computer: document.getElementById("computer-field-card"),
    },

    playersSide : {
    player1: "player-cards",
    computer:"computer-cards",
    },


    
    actions:{
        button: document.getElementById("next-duel"),
    },

};



const players = {
    player1: "player-cards",
};


const pathImages = "src/assets/icons";
const cardData = [
    {
        Id: 0,
        name: "blue Eyes White Dragon",
        type: " Paper",
        img: `${pathImages} Dragon.png`,
        WinOf:[1],
        loseOf:[2],
    },
     {
        Id: 1,
        name: "Dark magician",
        type: " Rock",
        img: `${pathImages} magician.png `,
        WinOf:[2],
        loseOf:[0],
    },
     {
        Id: 2,
        name: "Exodia",
        type: " Scissors",
        img: `${pathImages} exodia.png`,
        WinOf:[0],
        loseOf:[1],
    },
];

async function getRandomCardId () {
    const randomIndex = Math.floor(Math.random() * cardData.length);
    return cardData [ randomIndex].Id;
}

async function createCardImage(IdCard,FieldSide) {

    const cardImage = document.createElement("img");
    cardImage.setAttribute("height","100px");
    cardImage.setAttribute("src", "src/assets/icons/card-back.png");
    cardImage.setAttribute("data-id",IdCard);
    cardImage.classList.add("card");


    if(FieldSide === playersSide.player1){
        cardImage.addEventListener("click", ()=>{
            setCardsField(cardImage.getAttribute("data-id"));
        });
        cardImage.addEventListener("mouseover", ()=>{
            drawSelectCard(IdCard);
    
            
        })
    };

 return cardImage;
    
};

async function removeAllCardsImages() {
    const computerCards = document.querySelector(".card-box.framed#computer-cards");
    const computerImages = computerCards.querySelectorAll("img");
    computerImages.forEach((img) => img.remove());

    const playerCards = document.querySelector(".card-box.framed#player-cards");
    const playerImages = playerCards.querySelectorAll("img");
    playerImages.forEach((img) => img.remove());
}


async function setCardsField(cardId) {
    await removeAllCardsImages();

    let computerCardId = await getRandomCardId();

    state.fieldCards.player.style.display = "block"
    state.fieldCards.computer.style.display = "block"

    state.cardSprites.name.innerText = "";

    state.fieldCards.player.src = cardData[cardId].img;
     state.fieldCards.computer.src = cardData[computerCardId].img;

   let duelResults = await checkDuelResults(cardId, computerCardId);

   await updateScore();
   await drawButton(duelResults);

}

async function drawButton(text) {
    state.actions.button.innerText = text;
    state.actions.button.style.display = "block";
    
}


async function checkDuelResults(playerCardId, computerCardId) {

    let duelResults = "Empate"
    let playerCard = cardData[playerCardId];

    if(playerCard.WinOf.includes(computerCardId)){
        duelResults = "Ganhou"
        state.score.playerScore++;
    }
    
    if(playerCard.loseOf.includes(computerCardId)){
        duelResults = "Perdeu"
        state.score.player++;
    }
}


async function drawSelectCard(index) {

    state.cardSprites.avatar.src = cardData[index].img;
    state.cardSprites.name.innerText = cardData[index].name;
    state.cardSprites.type.innerText ="Attribute: " + cardData [index].type;
    
};

async function drawCards( cardNumbers, FieldSide) {

    for(let i = 0; i <cardNumbers; i++){
        const randomIdCard = await getRandomCardId()
        const cardImage = await createCardImage(randomIdCard, FieldSide);

      const fieldElement = document.getElementById(FieldSide);
if (fieldElement && cardImage instanceof Node) {
  fieldElement.appendChild(cardImage);
};

    };
    
};

function init(){

    drawCards(5, playersSide.player1);
    drawCards(5, playersSide.computer);

    const bgm = document.getElementById("bgm")
    bgm.play();
}

init();
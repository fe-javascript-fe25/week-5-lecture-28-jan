const log = (msg) => console.log(msg);

const oData = {};

document.querySelector('#newGame').addEventListener('click', initGame);

function initGame() {
    log('initGame()');
    initGlobalObject();
    setPlayerDetails();
    log(oData);
    generateStartingPlayer();

    document.querySelector('#form').classList.add('d-none');
    document.querySelector('#errorMsg').textContent = '';

    generateGameField();

    document.querySelector('#gameTable').addEventListener('click', executeMove);
}

function initGlobalObject() {
    log('initGlobalObject()');
    oData.playerOneScore = 0;
    oData.playerTwoScore = 0;
    oData.currentPlayer = 0;
    oData.currentMove = 1;
    oData.flippedCard = null;
    oData.remainingCards = 16;
}

function setPlayerDetails() {
    log('setPlayerDetails()');
    oData.playerOneNickname = document.querySelector('#nick_1').value;
    oData.playerTwoNickname = document.querySelector('#nick_2').value;
    oData.playerOneColor = document.querySelector('#color_1').value;
    oData.playerTwoColor = document.querySelector('#color_2').value;
}
function generateStartingPlayer() {
    log('generateStartingPlayer()');
    if(Math.random() < 0.5) {
        oData.currentPlayer = 1;
        setPlayerMessage(oData.playerOneNickname);
    } else {
        oData.currentPlayer = 2;
        setPlayerMessage(oData.playerTwoNickname);
    }
}

function setPlayerMessage(player) {
    log('setPlayerMessage()');
    document.querySelector('#msg').textContent = `Aktuell spelare är ${player}!`;
}

function generateGameField() {
    log('generateGameField()');
    const gameFieldRef = document.querySelector('#gameArea');
    gameFieldRef.innerHTML = '';
    gameFieldRef.classList.add('row', 'justify-content-center', 'mt-5');

    const tableRef = document.createElement('table');
    tableRef.id = 'gameTable';
    tableRef.classList.add('ml-0', 'mr-0');
    gameFieldRef.appendChild(tableRef);

    const deck = createDeck();
    log(deck);
    
    for(let i = 0; i < 4; i++) {
        const rowRef = document.createElement('tr');
        tableRef.appendChild(rowRef);

        for(let j = 0; j < 4; j++) {
            const cellRef = document.createElement('td');
            rowRef.appendChild(cellRef);
            cellRef.style = 'width: 100px; height: 160px; border: 1px solid darkgrey; font-size: 50px; text-align: center; background-color: #CCCCCC';

            const card = deck.pop();
            const imgRef = document.createElement('img');
            imgRef.alt = 'Bird';
            imgRef.src = card.imageUrl;
            imgRef.classList.add('w-100', 'd-none');
            imgRef.dataset.id = card.value;
            imgRef.dataset.cardInPlay = true;
            cellRef.appendChild(imgRef);
        }
    }
}

function createDeck() {
    log('createDeck()');
    const deck = [];
    for(let i = 1; i <= 8; i++) {
        deck.push({
            value : i,
            imageUrl : `./images/${i}.jpg`
        });
        deck.push({
            value : i,
            imageUrl : `./images/${i}.jpg`
        });
    }
    return shuffleCards(deck);
}

// Fisher Yates Shuffle
function shuffleCards(deck) {
    log('shuffleCards()');
    for(let i = deck.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const temp = deck[i];
        deck[i] = deck[j];
        deck[j] = temp;
    }
    log(deck);
    return deck;
}

function executeMove(event) {
    log('executeMove()');
    const card = event.target.firstChild;
    if(event.target.tagName === 'TD') {
        if(card.dataset.cardInPlay) {
            card.classList.toggle('d-none');
            if(oData.currentMove === 1) {
                oData.currentMove++;
                oData.flippedCard = card;
            } else {
                oData.currentMove--;
                if(card.dataset.id === oData.flippedCard.dataset.id) {
                    card.dataset.cardInPlay = false;
                    oData.flippedCard.dataset.cardInPlay = false;

                    if(oData.currentPlayer === 1) {
                        oData.playerOneScore++;
                        oData.flippedCard.style.border = `3px solid ${oData.playerOneColor}`;
                        card.style.border = `3px solid ${oData.playerOneColor}`;
                    } else {
                        oData.playerTwoScore++;
                        oData.flippedCard.style.border = `3px solid ${oData.playerTwoColor}`;
                        card.style.border = `3px solid ${oData.playerTwoColor}`;
                    }

                    // oData.remainingCards = oData.remainingCards - 2; // Ful kod med fungerar
                    oData.remainingCards -= 2; // Snygg kod

                } else {
                    setTimeout(() => {
                        card.classList.toggle('d-none');
                        oData.flippedCard.classList.toggle('d-none');
                        changePlayer();
                    }, 1500);
                }

                const winner = checkForWinner();
                if(winner !== 0) {
                    gameOver(winner);
                }
            }
        }
    }
}

function changePlayer() {
    log('changePlayer()');
    if(oData.currentPlayer === 1) {
        oData.currentPlayer = 2;
        setPlayerMessage(oData.playerTwoNickname);
    } else {
        oData.currentPlayer = 1;
        setPlayerMessage(oData.playerOneNickname);

    }
}

function checkForWinner() {
    if(oData.remainingCards === 0) {
        if(oData.playerOneScore > oData.playerTwoScore) {
            return 1;
        } else if(oData.playerOneScore < oData.playerTwoScore) {
            return 2; 
        } else {
            return 3;
        }
    } else {
        return 0;
    }
}

function gameOver(winner) {
    document.querySelector('#form').classList.remove('d-none');
    document.querySelector('#gameTable').removeEventListener('click', executeMove);

    let winnerName = '';
    if(winner === 1) {
        winnerName === oData.playerOneNickname;
    } else if(winner === 2) {
        winnerName === oData.playerTwoNickname;
    } else {
        winnerName = 'Ingen';
    }
    document.querySelector('#msg').textContent = `${winnerName} vann!`;
}
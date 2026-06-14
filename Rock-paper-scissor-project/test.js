let score = JSON.parse(localStorage.getItem('score')) || {
                wins:0,
                losses:0,
                ties:0
            }; 
        
        function pickComputerMove(){
            let randomNumber = Math.random();
            let ComputerMove = '';

            if(randomNumber >= 0 && randomNumber < 1/3){
                ComputerMove = 'Rock';
            }
            else if(randomNumber >= 1/3 && randomNumber < 2/3){
                ComputerMove = 'Paper';
            }
            else if(randomNumber >= 2/3 && randomNumber < 1){
                ComputerMove = 'Scissor';
            }
            return ComputerMove;
        }

        // --------Event Listeners----------

        document.querySelector('.js-rock-button').addEventListener('click', () => {
            playerGame('Rock');
        });

        document.querySelector('.js-paper-button').addEventListener('click', () => {
            playerGame('Paper');
        });

        document.querySelector('.js-scissor-button').addEventListener('click', () => {
            playerGame('Scissor');
        });
        

        document.body.addEventListener('keydown', (event) => {
            if(event.key === 'r'){
                playerGame('Rock');
            }
            else if(event.key === 'p'){
                playerGame('Paper');
            }
            else if(event.key === 's'){
                playerGame('Scissor');
            }
            else if(event.key === 'a'){
                autoPlay();
            }
            else if(event.key === 'Backspace'){
                showResetConfirmation();
            }
        })
 
        let result = '';
        function playerGame(playerMove){
            const ComputerMove = pickComputerMove();
            // for Rock
            if(playerMove === 'Rock'){
                if(ComputerMove === 'Rock'){
                    result = 'It\'s tie.';
                }
                else if(ComputerMove === 'Paper'){
                    result = 'you lose.';
                }
                else if(ComputerMove === 'Scissor'){
                    result = 'you Win.';
                }
            }

            //  for paper
            if(playerMove ==='Paper'){
                if(ComputerMove === 'Rock'){
                    result = 'you Win.';
                }
                else if(ComputerMove === 'Paper'){
                    result = 'It\'s tie.';
                }
                else if(ComputerMove === 'Scissor'){
                    result = 'you lose.';
                }
            }

            //  for Scissor
            if(playerMove === 'Scissor'){

                if(ComputerMove === 'Rock'){
                    result = 'you lose.';
                }
                else if(ComputerMove === 'Paper'){
                    result = 'you Win.';
                }
                else if(ComputerMove === 'Scissor'){
                    result = 'It\'s tie.';
                }
            }

            if(result === 'you Win.'){
                score.wins += 1;
            }
            else if(result === 'you lose.'){
                score.losses += 1;
            }
            else if(result === 'It\'s tie.'){
                score.ties += 1;
            }

            localStorage.setItem('score', JSON.stringify(score));

            updateScore();

            document.querySelector('.js-result').innerHTML = result;

            document.querySelector('.js-moves').innerHTML = `You
            <img src="images/${playerMove}-emoji.png" >  <img src="images/${ComputerMove}-emoji.png" > computer `;
        
        }

        function updateScore(){
            const pElement3 = document.querySelector('.js-score');
        pElement3.innerHTML = `wins: ${score.wins}, losses: ${score.losses}, ties: ${score.ties}`;
        }
        updateScore();

        // ----------------event listener----- reset button ------------
        function showResetConfirmation(){
            document.querySelector('.js-confirm-reset').innerHTML = `
            Are you sure you want to reset the score?
            <button class="js-reset-yes reset-yes">Yes</button>
            <button class="js-reset-no reset-no">No</button>
            `;

            document.querySelector('.js-reset-yes').addEventListener('click', () => {
                resetScore();
                removeResetConfirmation();
            });
            document.querySelector('.js-reset-no').addEventListener('click', () => {  
                removeResetConfirmation();
            });
        }

        function resetScore(){
            score.wins = 0;
                score.losses = 0;
                score.ties = 0;
                localStorage.removeItem('score');
                updateScore();
        }

        function removeResetConfirmation(){
            document.querySelector('.js-confirm-reset').innerHTML = '';
        }


        document.querySelector('.js-reset-button').addEventListener('click', () => {
            showResetConfirmation();
        });


// ---------------------auto play--------------------------
        let intervalId;
        let isAutoPlaying = false;

        function autoPlay(){
            if(!isAutoPlaying){
                intervalId = setInterval(() => {
                                const game = pickComputerMove();
                                playerGame(game);
                            }, 2000);
                isAutoPlaying = true;
            }
           else{
            clearInterval(intervalId);
            isAutoPlaying = false;
           }

           document.querySelector('.js-auto-play-button').innerHTML = document.querySelector('.js-auto-play-button').innerHTML === 'Auto play' ? 'Stop playing' : 'Auto play';
        }

        // -------event listener ----- auto play ----------

        document.querySelector('.js-auto-play-button').addEventListener('click', () => {
            autoPlay();
        });
    
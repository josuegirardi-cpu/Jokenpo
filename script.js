const result = document.querySelector('.result')
const humanScore = document.querySelector('#human-score')
const machineScore = document.querySelector('#machine-score')

let humanScoreNunber = 0
let machineScoreNunber = 0

const playMachine = () => {
  const choices = ['rock', 'paper', 'scissors']
  const randomNunber = Math.floor(Math.random() * 3)
  return choices[randomNunber]
}

const playHuman = (humanChoice) => {
  const machineChoice = playMachine()
  playTheGame(humanChoice, machineChoice)
}

const playTheGame = (human, machine) => {
  console.log('Humano: ' + human + ' | Maquina: ' + machine)

  if (human === machine) {
    result.innerHTML = 'Deu empate!'
  } else if (
    (human === 'paper' && machine === 'rock') ||
    (human === 'rock' && machine === 'scissors') ||
    (human === 'scissors' && machine === 'paper')
  ) {
    humanScoreNunber++
    humanScore.innerHTML = humanScoreNunber
    result.innerHTML = 'Você ganhou!'
  } else {
    machineScoreNunber++
    machineScore.innerHTML = machineScoreNunber
    result.innerHTML = 'Você perdeu para a Alexa!'
  }
}
let score1 = document.getElementById("score1")
let score2 = document.getElementById("score2")
let rematch = document.getElementsByClassName("playagain")

let scorehome = 0

function one1(){
    scorehome += 1
    score1.textContent = scorehome
}

function two1(){
    scorehome += 2
    score1.textContent = scorehome
}

function three1(){
    scorehome += 3
    score1.textContent = scorehome
}

let scoreaway = 0

function one2(){
    scoreaway += 1
    score2.textContent = scoreaway
}

function two2(){
    scoreaway += 2
    score2.textContent = scoreaway
}

function three2(){
    scoreaway += 3
    score2.textContent = scoreaway
}

function playagain(){
    scorehome = 0
    scoreaway = 0
    score1.textContent = scorehome
    score2.textContent = scoreaway
}
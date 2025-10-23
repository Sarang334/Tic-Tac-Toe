let gridCont = document.getElementById("gridContainer");
let turn = 'X';
let clicked = new Set();
let gameEnd = false;

gridCont.addEventListener('click',(event)=>{
    if(gameEnd){
        return;
    }
    if(clicked.has(event.target)){
        return;
    }
    event.target.querySelector('p').innerHTML = turn;
    clicked.add(event.target);
    turn = (turn == 'X') ? 'O' : 'X';
    checkWin();
});


function checkWin(){
    //if game has ended, turn the flag "gameEnd" to true and display who won or draw
    let cells = [];
    let filled = true;
    document.querySelectorAll('.gridCells > p').forEach((ele)=>{
        cells.push(ele.innerHTML);
    });
    //instead of looping use  a pre-defined array of winning positions
    let grid = [];
    for(let i = 0; i < cells.length; i += 3){
        grid.push(cells.slice(i,i+3));
    }
    let marks = [];
    grid.forEach(ele=>{
        marks.push(ele.join(''));
    });
    let mainDiag = '', antiDiag = '';

    for(let i = 0; i <3; i++){
        let col = '';
        for(let j = 0; j < 3; j++){
            if(i ==j){
                mainDiag += grid[i][j];
            }
            if(i + j == 2){
                antiDiag += grid[i][j];
            }
            col += grid[j][i]
        }
        marks.push(col);
    }
    marks.push(mainDiag);
    marks.push(antiDiag);
    marks.forEach(ele=>{
        if(ele === 'XXX'){
            gameEnd = true;
            document.getElementById('result').innerHTML = 'X won';
        }else if(ele === 'OOO'){
            gameEnd = true;
            document.getElementById('result').innerHTML = 'O won';
        }else if(ele.length < 3){
            filled = false;
        }
    })
    if(filled){
        gameEnd = true;
        document.getElementById('result').innerHTML = "it's draw";
    }
}


let restartButton = document.getElementById('restart');
restartButton.addEventListener('click',(event)=>{
    clicked.clear();
    turn = 'X';
    document.querySelectorAll('.gridCells > p').forEach((ele)=>{
        ele.innerHTML = '';
    });
    document.getElementById('result').innerHTML = '';
    gameEnd = false;
});
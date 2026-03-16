const main = document.querySelector("main");
const mainDiv = document.createElement('div');
let heightArray = [];


mainDiv.classList.add('main-div');

main.appendChild(mainDiv);


for(let num = 0 ; num<20; num++){
    let blockHeight = Math.round(Math.random()* (100 - 1) + 1);
    heightArray.push(blockHeight);
 
    mainDiv.insertAdjacentHTML(
        'beforeend', 
        `<div class="block"> <div class="column" id = "height-${blockHeight}" style = 'height: ${blockHeight*5}px;'></div> <span class="height" >${blockHeight}</span></div>`
    );
};

let heightArrayForSort = heightArray;
heightArrayForSort.sort((a, b) => a - b);
heightArrayForSort.splice(0, 17);


const blockArray = document.querySelectorAll('.block')
let numForNext = 0;
next()

function sort(block){
    
    block.classList.remove('sorting-now');

    if(heightArrayForSort.includes(Number(block.children[1].textContent))){
        block.classList.add('max-height');
        
    } else{
        block.classList.add('sorted');

    }
   
}




function next() {
  if ( numForNext < blockArray.length) {
        let block = blockArray[numForNext];
        block.classList.add('sorting-now');
        setTimeout(() => {
            sort(block);
        }, 250);
        numForNext++;
        setTimeout(next, 250);
}
}


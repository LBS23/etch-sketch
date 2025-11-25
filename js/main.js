const container = document.querySelector(".container") //grabs the container where the grid is
const def = 16; //default size of grid for the first iteration (opening the website)
const btn = document.querySelector(".grid-change"); //grabs the button for the newest grid
newGrid(def);
function newGrid(size) { //function called once the user clicks the button, it creates the new grid
    const fullSize = size*size
    for (let j = 0; j < fullSize; j++) { //since the grid will be fixed, whenever a new grid is set up, i ask for the amount, and multiply it by itself, getting the area needed.
        let box = document.createElement("div");
        const basis = `${100 / size}%`;
        box.classList.add("box");
        container.appendChild(box);
        box.style.flexBasis = basis;
        box.textContent = "";
        box.addEventListener('mouseenter', () => {
        box.style.backgroundColor = "black";
        box.style.border = "1px solid white";
    })
};
    }
    
    
btn.addEventListener('click', () => { //This event takes care of the 
    const resize = prompt("Enter the new size");
    let toRemove = document.getElementsByClassName("box");
    for (let i = toRemove.length - 1; i >=0; i--){
        toRemove[i].remove()
    }
    newGrid(resize);
});



const container = document.querySelector(".container") //grabs the container where the grid is
const newGrid = document.querySelector(".grid-change"); //grabs the button for the newest grid
const reset = document.querySelector("#reset");
let resize = 0;
function grid(size = 16) { //function called once the user clicks the button, it creates the new grid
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
grid(16); //starting grid

    
newGrid.addEventListener('click', () => { 
    resize = Number(prompt("Enter the new size"));
    let toRemove = document.getElementsByClassName("box");
    for (let i = toRemove.length - 1; i >=0; i--){
        toRemove[i].remove()
    }
    grid(resize);
});
reset.addEventListener('click', () => {
    if (resize == "") {
        let toRemove = document.getElementsByClassName("box");
        for (let i = toRemove.length - 1; i >=0; i--){
            toRemove[i].remove()
        }
        grid(16);
    }
    else {
        let toRemove = document.getElementsByClassName("box");
        for (let i = toRemove.length - 1; i >=0; i--){
            toRemove[i].remove()
        }
        grid(resize);
    }
})



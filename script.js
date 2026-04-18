let btn = document.querySelector("button");
let bulb = document.querySelector(".bulb")
console.dir(btn)

btn.addEventListener("click",function(){

    // bulb.classList.toggle("on")
    if (btn.innerText === "On") {
        btn.innerText = "Off"
        bulb.style.backgroundColor = "yellow";
        bulb.style.boxShadow = "0 0 20px yellow";
        document.title = "On bulb"
    }
    else{
        btn.innerText = "On"
        bulb.style.backgroundColor="Grey";
        document.title = "Off bulb"
    }
}
)
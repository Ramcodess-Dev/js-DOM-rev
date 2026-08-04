// 4 pillars of DOM

// 1. selection of an element
// 2.changing HTML
// 3.changing CSS
// 4.Event listener

// var a = document.querySelector("h1")
// console.log(a)

// document.querySelector("h1")
// a.innerHTML = "Changed HTML"

// var a = document.querySelector("h1")
// a.style.color = "red"
// a.style.backgroundColor = "black"

// var a = document.querySelector("h1")

// a.addEventListener("click",function(){
//     a.innerHTML = "whatsupp guysss!!!"
//     a.style.color = "yellow"
//     a.style.backgroundColor = "black"


// })

var bulb = document.querySelector("#bulb")
var btn = document.querySelector("button")

var flag = 0

btn.addEventListener("click",function(){
    if (flag == 0){
        bulb.style.backgroundColor = "yellow"
        console.log("clicked")
        flag = 1

    }else{
        bulb.style.backgroundColor = "transparent"
        console.log("again clicked")
        flag = 0

    }
    

})
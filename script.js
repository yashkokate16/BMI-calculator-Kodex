// let height = document.getElementById("height")
// let weight = document.getElementById("weight")
let btn = document.getElementById("btn")

let result = document.querySelector("#result")
let category = document.querySelector("#Category")
let progress = document.querySelector("#progress")

let Bmi

btn.addEventListener("click", () =>{
    let height = document.getElementById("height").value
    let weight = document.getElementById("weight").value
    height = height / 100
    Bmi = weight / (height * height)


    if(height === '' || weight === "") {
        alert("Please enter height and weight")
    }else if(Bmi < 18.5 ) {
     category.innerText = "UnderWeight"
     progress.style.background = "orange"
   } else if(Bmi > 18.5 && Bmi < 24.9) {
       category.innerText = "Normal Weight"
       progress.style.background = "green"
   } else if(Bmi > 25 && Bmi < 29.9) {
    category.innerText = "OverWeight"
    progress.style.background = "yellow"
   } else {
    category.innerText = "Obese"
    progress.style.background = "red"
   }

  Bmi = Bmi.toFixed(2)
  result.innerText = `Yous BMI Is ${Bmi}`

   let meterValue = (Bmi / 40) * 100
 progress.style.width = meterValue + "%"


//   local storage //
   localStorage.setItem("Bmi", Bmi)
   localStorage.setItem("category", category.innerText)

   localStorage.setItem("height", height)
   localStorage.setItem("weight", weight)
   localStorage.setItem("color", progress.style.background )


})

window.addEventListener("DOMContentLoaded", () => {

let savedBmi = localStorage.getItem("Bmi")
let savedCategory = localStorage.getItem("category")

let savedHeight = localStorage.getItem("height")
let savedWeight= localStorage.getItem("weight")
let savedColor = localStorage.getItem("color")


if(savedBmi && savedCategory){
    result.innerText = `Your BMI is ${savedBmi}`
    category.innerText = savedCategory
     
    height.value = savedHeight * 100
    weight.value = savedWeight
    progress.style.background = savedColor;

     let meterValue = (savedBmi / 40) * 100
     progress.style.width = meterValue + "%"
} 

})
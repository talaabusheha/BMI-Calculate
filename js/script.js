let btn=document.querySelector("div button")
btn.addEventListener("click",()=>{
let we =document.getElementById("we").value
let he =document.getElementById("ta").value
const BMI =we/(he*he)  
console.log(we)
console.log(he)
document.getElementById("bmi").innerHTML=BMI
let bmiCategory;
if(BMI<18){
    bmiCategory="Thin"
}
else if(BMI<24.9){
    bmiCategory="Ideal"
}
else if(BMI<29.9){
    bmiCategory="Plus weight"
}
else if(BMI<34.9){
    bmiCategory="First grade obesity"
}
else if(BMI<39.9){
    bmiCategory="Second score"
}
else {
    bmiCategory="Dangerous obesity"
}
document.getElementById("bmi-category").innerHTML=bmiCategory
we=""
he=""
})


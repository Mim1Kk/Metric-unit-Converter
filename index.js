const volume = 3.8
const length = 3.28
const mass = 2.2

const convertBtn = document.getElementById("convert-el")
const resetBtn = document.getElementById("reset-el")
const inputNum = document.getElementById("unit-num")

const lenUnit = document.getElementById("length-unit")
const volUnit = document.getElementById("volume-unit")
const massUnit = document.getElementById("mass-unit")

convertBtn.addEventListener("click",function(){
    if(inputNum.value == ""){
        lenUnit.innerHTML = `0 meters = 0 feet | 0 feet = 0 meters`
        volUnit.innerHTML = `0 liters = 0 gallons | 0 gallons = 0 liters`
        massUnit.innerHTML = `0 kilos = 0 pounds | 0 pounds = 0 kilos`
    }
    else{
        lenUnit.innerHTML = `${inputNum.value} meters = ${(inputNum.value*length).toFixed(2)} feet | ${inputNum.value} feet = ${(inputNum.value/length).toFixed(2)} meters`
        volUnit.innerHTML = `${inputNum.value} liters = ${(inputNum.value*volume).toFixed(2)} gallons | ${inputNum.value} gallons = ${(inputNum.value/volume).toFixed(2)} liters`
        massUnit.innerHTML = `${inputNum.value} kilos = ${(inputNum.value*mass).toFixed(2)} pounds | ${inputNum.value} pounds = ${(inputNum.value/mass).toFixed(2)} kilos`
    }
})

resetBtn.addEventListener("click",function(){
    inputNum.value=""
    lenUnit.innerHTML = `0 meters = 0 feet | 0 feet = 0 meters`
    volUnit.innerHTML = `0 liters = 0 gallons | 0 gallons = 0 liters`
    massUnit.innerHTML = `0 kilos = 0 pounds | 0 pounds = 0 kilos`
})
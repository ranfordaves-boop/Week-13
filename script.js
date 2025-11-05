"use strict"
document.addEventListener("DOMContentLoaded", function(){
  const button  = document.getElementById("btn1");

  button.addEventListener("click", function(){
    const name = document.getElementById("name").value;
    document.getElementById("result").textContent = "Hello, " + name + "!";

    const age = document.getElementById("age").value;
    document.getElementById("result1").textContent = "You're, " + age + " Years Old!";

    const course = document.getElementById("course").value;
    document.getElementById("result2").textContent = "You're currently taking " + course + " Degree!";
 });
});
//Ranford
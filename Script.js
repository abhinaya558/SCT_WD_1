window.addEventListener("scroll", function(){

const header = document.querySelector("header");

if(window.scrollY > 50){
header.style.background = "#020617";
header.style.transition = "0.4s";
}
else{
header.style.background = "rgba(15,23,42,0.95)";
}

});

console.log("SkillCraft Technology Website Loaded Successfully");

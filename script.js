alert("Welcome to my first interactive website!");

// Make heading turn red when clicked
const heading = document.querySelector("h1");
heading.addEventListener("click", function () {
    heading.style.color = "red";
    alert("You clicked the heading!");
});

// Change background color when button is clicked
const changeBgBtn = document.querySelector("#change-bg");
changeBgBtn.addEventListener("click", function () {
    document.body.style.backgroundColor =
        "#" + Math.floor(Math.random() * 16777215).toString(16);
});
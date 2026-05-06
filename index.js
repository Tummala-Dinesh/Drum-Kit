// Mouse click detection
for (var i = 0; i < document.querySelectorAll(".drum").length; i++) {
  document.querySelectorAll(".drum")[i].addEventListener("click", function () {
    var buttonInnerHTML = this.innerHTML;
    makeSound(buttonInnerHTML);
    makeAnimation(buttonInnerHTML);
  });
}

// Keyboard detection
document.addEventListener("keypress", function (event) {
  makeSound(event.key);
  makeAnimation(event.key);
});

// Sound function
function makeSound(key) {
  switch (key) {
    case "w":
      new Audio("./sounds/tom-1.mp3").play();
      break;

    case "a":
      new Audio("./sounds/tom-2.mp3").play();
      break;

    case "s":
      new Audio("./sounds/tom-3.mp3").play();
      break;

    case "d":
      new Audio("./sounds/tom-4.mp3").play();
      break;

    case "j":
      new Audio("./sounds/snare.mp3").play();
      break;

    case "k":
      new Audio("./sounds/kick-bass.mp3").play();
      break;

    case "l":
      new Audio("./sounds/crash.mp3").play();
      break;

    default:
      console.log(key);
  }
}
function makeAnimation(currentkey){
  document.querySelector("." + currentkey).classList.add("pressed");
  
  setTimeout(function(){
     document.querySelector("." + currentkey).classList.remove("pressed");
  },100);
}


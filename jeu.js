// Tape le pad — écris ton code ici.
const lecture = document.querySelector("#lecture");
lecture.textContent = "Prêt";

const $padList = document.querySelectorAll(".pad");

function declencherSon(event) {
  const clickedElement = event.currentTarget;

  const soundType = clickedElement.getAttribute("data-son");

  const soundName = "son" + "-" + soundType;

  const audioElement = document.getElementById(soundName);

  audioElement.play();
}

$padList.forEach((pad) => {
  pad.addEventListener("click", declencherSon);
});

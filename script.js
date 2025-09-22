const kits = ["crash", "kick", "snare", "tom"];

const container = document.querySelector(".container");

kits.forEach((kit) => {
  const btn = document.createElement("button");
  btn.classList.add("btn");
  btn.innerText = kit;
  btn.style.backgroundImage = `url(${kit}.jpg)`
  container.appendChild(btn);
  const audio = document.createElement("audio");
  audio.src = `${kit}.mp3`
  btn.appendChild(audio);
  btn.addEventListener(('click'), () => {
    audio.pause()
    audio.currentTime = 0;
    audio.play();
  })
})
const happy_face = document.getElementById("happy_face");
const h1 = document.getElementById("text");
let child = null;
let clicked = false;
function openWindow() {
    child = window.open('yaai.html');
    monitorChild();
}

function monitorChild() {
  const interval = setInterval(() => {
    if (!child || child.closed) {
      clearInterval(interval);
      // Reabrir la ventana
      child = window.open('yaai2.html', '_blank', 'width=600, height=400');
      monitorChild();
    }
  }, 1000);
}

function change(page) {
    window.location.href = page;
}

function sleep(seconds) {
    return new Promise(resolve => setTimeout(resolve, seconds * 1000))
}


async function program() {
    const button = document.getElementById("button");
    document.body.removeChild(button);
    const music = document.getElementById("music");
    try {
        music.muted = true;
        await music.play();
        music.muted = false;
        console.log("🎵 Música iniciada automáticamente");
    } catch (e) {
        console.warn("Autoplay bloqueado, intentando en evento de usuario...");
        document.addEventListener("click", () => music.play(), { once: true });
    } 
    clicked = true;
    console.log("YOU'RE AN IDIOT")
    while (true) {
        document.body.style.setProperty("background-color", "black", "important");
        happy_face.style.color = "white";
        h1.style.cssText = "text-align: center; font-size: 100px; font-family: Tahoma; color: white";
        await sleep(1);
        document.body.style.setProperty("background-color", "white", "important");  
        happy_face.style.color = "black";
        h1.style.cssText = "text-align: center; font-size: 100px; font-family: Tahoma; color: black";
        await sleep(1);
    }
}

async function program2() {
    clicked = true;
    console.log("YOU'RE AN IDIOT")
    while (clicked) {
        document.body.style.setProperty("background-color", "black", "important");
        happy_face.style.color = "white";
        h1.style.cssText = "text-align: center; font-size: 100px; font-family: Tahoma; color: white";
        await sleep(1);
        document.body.style.setProperty("background-color", "white", "important");  
        happy_face.style.color = "black";
        h1.style.cssText = "text-align: center; font-size: 100px; font-family: Tahoma; color: black";
        await sleep(1);
    }
}


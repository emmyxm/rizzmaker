const textSection = document.getElementById("text-section");
const button = document.getElementById("btn");
const buttonTwo = document.getElementById("btn-two");

let rizzes = [
  "roses are red violets are blue baby girl dey wii me lemme make you my boo",
  "I for like give you one of my kindneys but na only one dey",
  "make ur dad dey wii me na",
  "Are you a bug in my code? Because I can’t stop thinking about you.",
  "I was gonna focus today, but then you showed up.",
  "You must be JavaScript, because you make my world interactive.",
  "Are you WiFi? Because I’m feeling a strong connection.",
  "I don’t chase, but for you I might refactor my life.",
  "Is your name Google? You got everything I’m searching for.",
  "I tried to debug my heart… turns out it’s you.",
  "Are you CSS? Because you styled my whole mood.",
  "I was fine until you smiled, now my logic is broken.",
  "You don’t need filters, your presence already upgrades the quality.",
  "Are you an API? Because I need your response.",
  "My heart runs on low battery whenever you’re not around.",
  "You walked in and my confidence auto-deployed.",
  "I don’t believe in luck, but meeting you feels intentional.",
  "You must be a shortcut, because you just saved me time.",
  "Are you HTML? Because you’re the structure I was missing.",
  "I’m not nervous… my heart just runs fast near you.",
  "If vibes were currency, you’d be expensive.",
  "You got that calm energy that makes noise unnecessary.",
  "I don’t stutter often, but you just broke my flow.",
  "Are you a pull request? Because I’d approve you instantly.",
  "You don’t talk much, but your presence is loud.",
  "I was focused till you distracted me beautifully.",
  "You feel like peace, not pressure.",
  "I don’t overthink, but you’re an exception.",
  "You don’t need rizz… you ARE the rizz.",
  "Are you dark mode? Because you just feel right.",
  "You got me smiling for no logical reason.",
  "I came with confidence, now I’m humbled.",
  "You’re not my type… you’re better.",
  "I don’t flirt, I just speak facts — and you’re stunning.",
  "You move like you know your worth.",
  "If calm had a face, it’d look like you.",
  "You just upgraded my whole day.",
  "I wasn’t ready, but I’m interested.",
  "Your aura entered before you did.",
  "I don’t rush things, but I’d walk with you.",
  "You’re the kind of distraction I wouldn’t block.",
  "I don’t say much, but I notice everything — especially you.",
];

let desire = [
  "Desire is my sister and one of my greatest supporter i just wanted to yall i love her so much",
];

button.addEventListener("click", () => {
  textSection.classList.remove("fade");

  let randomIndex = Math.floor(Math.random() * rizzes.length);
  textSection.textContent = rizzes[randomIndex];

  void textSection.offsetWidth;

  textSection.classList.add("fade");
});

buttonTwo.addEventListener("click", () => {
  textSection.classList.remove("fade");

  const passWord = prompt("Enter the password given by creator");

  if (passWord === "mylove") {
    textSection.textContent = desire[0];
  } else {
    alert("Stop trying the password you are not desire");
    return;
  }

  void textSection.offsetWidth;
  textSection.classList.add("fade");
});

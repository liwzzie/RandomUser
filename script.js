const userBox = document.getElementById("userBox");
const generateBtn = document.getElementById("generateBtn");
const bgTransition = document.querySelector(".bg-transition");
const bearEyes = document.querySelector(".bear-eyes");
const bear = document.querySelector(".bear");

generateBtn.addEventListener("click", async () => {

  bgTransition.classList.add("active");
  setTimeout(() => {
    bgTransition.classList.remove("active");
  }, 2000); 

  try {
    const res = await fetch("https://randomuser.me/api/");
    const data = await res.json();
    const user = data.results[0];
    const name = `${user.name.first} ${user.name.last}`;
    userBox.textContent = name;
  } catch (err) {
    userBox.textContent = "Gagal memuat user 😢";
  }

  generateBtn.classList.add("active");
  setTimeout(() => generateBtn.classList.remove("active"), 200);
});


document.addEventListener("mousemove", (e) => {
  const rect = bear.getBoundingClientRect(); 
  const bearCenterX = rect.left + rect.width / 2;
  const bearCenterY = rect.top + rect.height / 2;


  const deltaX = e.clientX - bearCenterX;
  const deltaY = e.clientY - bearCenterY;


  const maxMove = 8;  
  const moveX = Math.max(Math.min(deltaX / 20, maxMove), -maxMove);
  const moveY = Math.max(Math.min(deltaY / 20, maxMove), -maxMove);

  bearEyes.style.transform = `translate(calc(-50% + ${moveX}px), ${moveY}px)`;
});

document.addEventListener("mouseleave", () => {
  bearEyes.style.transform = 'translate(-50%, 0)';
});

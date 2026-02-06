const buttons = document.querySelectorAll(".lolo");
const elonmodal = document.querySelectorAll(".modal-elon");

// modal ochish
buttons.forEach((btn, index) => {
  btn.addEventListener("click", () => {
    // hamma modallarni yopish
    elonmodal.forEach((modalel) => {
      modalel.classList.remove("activ");
    });

    // bosilgan tugmaga mos modalni ochish
    if (elonmodal[index]) {
      elonmodal[index].classList.add("activ");
    }
  });
});

// modal yopish (close tugma)
document.querySelectorAll(".lose-3").forEach((button) => {
  button.addEventListener("click", () => {
    button.closest(".modal-elon").classList.remove("activ");
  });
});

const login = document.querySelector(".login");
const modall = document.querySelector(".modal-login");
const lose1 = document.querySelector(".lose-1");

login.addEventListener("click", () => {
  modall.classList.add("activ");
});

lose1.addEventListener("click", () => {
  modall.classList.remove("activ");
});

const myforml = document.querySelector(".Myform-login");
const ism1 = document.querySelector(".ism-1");
const parol1 = document.querySelector(".parol-1");
const eror = document.querySelector(".erortext-1");

myforml.addEventListener("submit", (e) => {
  e.preventDefault();
  if (ism1.value === "" || parol1.value === "") {
    eror.textContent = "Malumot to'liq emas!";
  } else {
    Toastify({
      text: "NoocK Team ga xush kelibsiz!",
      duration: 3000,
      style: {
        fontSize: "16px",
        padding: "20px 26px",
        borderRadius: "12px",
        background: "linear-gradient(150deg, #e1e1e1, #1e79a0,#1e79a0,#e1e1e1)",
      },
    }).showToast();
    myforml.reset();
    eror.textContent = "";
    modall.classList.remove("activ");
  }
});

const sign = document.querySelector(".sign");
const modals = document.querySelector(".modal-sign");
const lose2 = document.querySelector(".lose-2");

sign.addEventListener("click", () => {
  modals.classList.add("activ");
});

lose2.addEventListener("click", () => {
  modals.classList.remove("activ");
});

const myforms = document.querySelector(".Myform-sign");
const ism2 = document.querySelector(".ism-2");
const parol2 = document.querySelector(".parol-2");
const email2 = document.querySelector(".email-2");
const eror2 = document.querySelector(".erortext-2");

myforms.addEventListener("submit", (e) => {
  e.preventDefault();
  if (ism2.value === "" || email2.value === "" || parol2.value === "") {
    eror2.textContent = "Malumot to'liq emas!";
  } else {
    alert("Saytimizga hush kelibsiz!");
    myforms.reset();
    eror2.textContent = "";
    modals.classList.remove("activ");
  }
});


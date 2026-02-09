let form = document.querySelector("form");
let input = document.querySelectorAll("input");
let content = document.querySelector(".content");
form.addEventListener("submit", function (dets) {
  dets.preventDefault();

  let card = document.createElement("div");
  card.classList.add("card");

  let image = document.createElement("div");
  image.classList.add("image");

  let img = document.createElement("img");
  img.classList.add("img");
  img.setAttribute("src", input[0].value);
  console.log(img);
  image.appendChild(img);
  card.appendChild(image);

  let name = document.createElement("h3");
  name.classList.add("h3");
  name.textContent = input[1].value;

  let age = document.createElement("p");
  age.classList.add("ocp");
  age.textContent = input[2].value;

  let email = document.createElement("p");
  email.classList.add("bio");
  email.textContent = input[3].value;

  card.appendChild(name);
  card.appendChild(age);
  card.appendChild(email);
  content.appendChild(card);

  input.forEach(function (val) {
    if (val.type !== "submit") {
      val.value = "";
    }
  });
});

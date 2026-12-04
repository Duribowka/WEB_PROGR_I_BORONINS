
console.log("script.js ir pieslēgts");

const ievade = document.getElementById("jauns");
const poga = document.getElementById("pievienot");
const saraksts = document.getElementById("saraksts");

poga.addEventListener("click", function () {

    const teksts = ievade.value.trim();

    if (teksts === "") {
        return;
    }

    const li = document.createElement("li");

    const span = document.createElement("span");
    span.textContent = teksts;

    const dzest = document.createElement("button");
    dzest.textContent = "Dzēst";

    li.appendChild(span);
    li.appendChild(dzest);

    li.addEventListener("click", function () {
        li.classList.toggle("izdarits");
    });

    dzest.addEventListener("click", function (event) {
        event.stopPropagation();
        li.remove();
    });

    saraksts.appendChild(li);

    ievade.value = "";
    ievade.focus();
});
let uzdevumi = [
    { teksts: "Izpētīt JavaScript masīvus", izdarits: true },
    { teksts: "Izveidot TODO sarakstu", izdarits: false },
    { teksts: "Izmēģināt localStorage", izdarits: false }
];

const saraksts = document.getElementById("saraksts");
const skaits = document.getElementById("skaits");
const jauns = document.getElementById("jauns");
const pievienot = document.getElementById("pievienot");

// Saglabā pašreizējo masīvu localStorage.
function saglabat() {
    localStorage.setItem("n13-uzdevumi", JSON.stringify(uzdevumi));
}

// Ielādē iepriekš saglabātos uzdevumus.
const saglabatie = localStorage.getItem("n13-uzdevumi");

if (saglabatie !== null) {
    try {
        uzdevumi = JSON.parse(saglabatie);
    } catch (error) {
        console.error("Neizdevās nolasīt localStorage datus:", error);
    }
}

function zimetSarakstu() {
    saraksts.innerHTML = "";

    let izdaritiSkaits = 0;

    for (let i = 0; i < uzdevumi.length; i++) {
        const li = document.createElement("li");
        const span = document.createElement("span");
        const dzest = document.createElement("button");

        span.textContent = uzdevumi[i].teksts;
        dzest.textContent = "Dzēst";
        dzest.type = "button";

        if (uzdevumi[i].izdarits) {
            li.classList.add("izdarits");
            izdaritiSkaits++;
        }

        li.addEventListener("click", function () {
            uzdevumi[i].izdarits = !uzdevumi[i].izdarits;
            zimetSarakstu();
        });
        dzest.addEventListener("click", function (event) {
            event.stopPropagation();
            uzdevumi.splice(i, 1);
            zimetSarakstu();
        });

        li.append(span, dzest);
        saraksts.append(li);
    }

    skaits.textContent =
        `Uzdevumi: ${uzdevumi.length}, izdarīti: ${izdaritiSkaits}`;
    saglabat();
}

function pievienotUzdevumu() {
    const teksts = jauns.value.trim();

    if (teksts === "") {
        return;
    }

    uzdevumi.push({
        teksts: teksts,
        izdarits: false
    });

    jauns.value = "";
    zimetSarakstu();
}

pievienot.addEventListener("click", pievienotUzdevumu);

jauns.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        pievienotUzdevumu();
    }
});
zimetSarakstu();
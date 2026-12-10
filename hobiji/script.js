const hobiji = [
    "Izglitošana",
    "Gulešana",
    "Ēdienu gatavošana",
    "Šaha spēle",
    "Staigašana"
];
console.log("hobiji.length =", hobiji.length);
console.log("hobiji[0] =", hobiji[0]);
console.log("hobiji[5] =", hobiji[5]);

/*
Kāpēc hobiji[5] ir undefined?
Masīva indeksi sākas ar 0:
0 -> pirmais elements
1 -> otrais
2 -> trešais
3 -> ceturtais
4 -> piektais

Tātad 5. indekss nozīmētu sesto elementu, kura mums nav.
*/

for (let i = 0; i < hobiji.length; i++) {
    console.log(i, hobiji[i]);
}
function zimetSarakstu() {
    const saraksts = document.getElementById("saraksts");
    const skaits = document.getElementById("skaits");
    const dzestIzvele = document.getElementById("dzestIzvele");

    saraksts.innerHTML = "";
    dzestIzvele.innerHTML = "";

    hobiji.forEach((hobijs, index) => {
        const li = document.createElement("li");
        li.className = "hobby-item";

        const name = document.createElement("div");
        name.className = "hobby-name";

        const number = document.createElement("span");
        number.className = "hobby-index";
        number.textContent = index + 1;

        const text = document.createElement("span");
        text.textContent = hobijs;

        const deleteButton = document.createElement("button");
        deleteButton.className = "button danger";
        deleteButton.textContent = "Dzēst";

        deleteButton.addEventListener("click", () => {
            hobiji.splice(index, 1);
            console.log("Pēc dzēšanas:", hobiji);
            zimetSarakstu();
        });
        name.appendChild(number);
        name.appendChild(text);
        li.appendChild(name);
        li.appendChild(deleteButton);
        saraksts.appendChild(li);

        const option = document.createElement("option");
        option.value = index;
        option.textContent = hobijs;
        dzestIzvele.appendChild(option);
    });

    skaits.textContent = `${hobiji.length} ${hobiji.length === 1 ? "hobijs" : "hobiji"}`;

    if (hobiji.length === 0) {
        const empty = document.createElement("li");
        empty.className = "empty";
        empty.textContent = "Saraksts ir tukšs.";
        saraksts.appendChild(empty);
    }
}

const forma = document.getElementById("pievienosanasForma");
const ievade = document.getElementById("jauns");
const pazinojums = document.getElementById("pievienot");

forma.addEventListener("submit", (event) => {
    event.preventDefault();

    const jaunais = ievade.value.trim();

    if (jaunais === "") {
        pazinojums.textContent = "Ievadi hobija nosaukumu!";
        return;
    }

    hobiji.push(jaunais);
    console.log("Pievienots:", jaunais);
    console.log("Hobiji:", hobiji);

    pazinojums.textContent = `Pievienots hobijs: "${jaunais}"`;
    ievade.value = "";

    zimetSarakstu();
});

function sajauktHobijus() {
    for (let i = hobiji.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));

        [hobiji[i], hobiji[j]] = [hobiji[j], hobiji[i]];
    }

    console.log("Sajaukts:", hobiji);
    zimetSarakstu();
}

document.getElementById("sajaukt").addEventListener("click", sajauktHobijus);

console.log("Math.random() piemērs:", Math.random());
console.log(
    "Math.random() ir no 0 (ieskaitot) līdz 1 (neieskaitot), " +
    "tāpēc Math.floor(Math.random() * (i + 1)) dod veselu skaitli no 0 līdz i."
);

function kartotHobijus() {
    hobiji.sort((a, b) => a.localeCompare(b, "lv"));

    console.log("Sakārtots A–Z:", hobiji);
    zimetSarakstu();
}

document.getElementById("kartot").addEventListener("click", kartotHobijus);

/*
Kāpēc sort() bez funkcijas var kļūdīties?
Pēc noklusējuma sort() salīdzina elementus kā tekstu
pēc Unicode secības. Latviešu alfabētam labāk izmantot
localeCompare(..., "lv"), lai salīdzināšana ņemtu vērā
latviešu valodas kārtību.
*/
document.getElementById("dzest").addEventListener("click", () => {
    if (hobiji.length === 0) {
        return;
    }

    const index = Number(document.getElementById("dzestIzvele").value);

    if (Number.isNaN(index)) {
        return;
    }

    const izdzestais = hobiji[index];

    hobiji.splice(index, 1);

    console.log(`Izdzēsts: ${izdzestais}`);
    console.log("Atlikušies:", hobiji);

    zimetSarakstu();
});

zimetSarakstu();

/*
F5 eksperiments:
1. Pievieno jaunu hobiju.
2. Nospied F5.
3. Jaunais hobijs pazudīs.

Kāpēc?
Jo hobiji ir parasts JavaScript masīvs atmiņā.
Pārlādējot lapu, script.js tiek palaists no sākuma
un const hobiji tiek izveidots no jauna ar 5 sākotnējiem elementiem.
*/

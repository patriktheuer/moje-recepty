// Rozšíøená databáze receptù
const recepty = [
    {
        nazev: "Svíèková na smetanì",
        ingredience: ["Hovìzí zadní", "Koøenová zelenina", "Smetana ke šlehání", "Brusinky", "Knedlík"],
        postup: "Koøenovou zeleninu orestujeme na másle, pøidáme maso a koøení, podlijeme a peèeme do mìkka. Maso vyjmeme, zeleninu rozmixujeme, zjemníme smetanou a dochutíme citronem a cukrem."
    },
    {
        nazev: "Babièèina bábovka",
        ingredience: ["Polohrubá mouka", "Cukr krupice", "Vejce", "Mléko", "Olej", "Kakao"],
        postup: "Žloutky utøeme s cukrem a olejem. Pøidáme mléko, mouku s práškem do peèiva a nakonec opatrnì vmícháme sníh z bílkù. Èást tìsta obarvíme kakaem a peèeme ve formì na 180 °C cca 45 minut."
    },
    {
        nazev: "Rychlá èesneèka",
        ingredience: ["Èesnek (6 stroužkù)", "Brambory", "Silný vývar", "Majoránka", "Krutony", "Sýr"],
        postup: "Brambory nakrájíme na kostièky a uvaøíme ve vývaru do mìkka. Tìsnì pøed koncem pøidáme prolisovaný èesnek, majoránku, sùl a pepø. Na talíøi zdobíme krutony a strouhaným sýrem."
    },
    {
        nazev: "Domácí pizza",
        ingredience: ["Hladká mouka", "Droždí", "Voda", "Olivový olej", "Rajèatové sugo", "Mozzarella"],
        postup: "Z mouky, vody, droždí, soli a oleje vypracujeme tìsto a necháme hodinu kynout. Vyválíme tenkou placku, potøeme sugem, poklademe sýrem a peèeme na maximální teplotu cca 8-10 minut."
    },
    {
        nazev: "Tìstoviny s pestem",
        ingredience: ["Tìstoviny", "Bazalkové pesto", "Parmazán", "Piniové oøíšky", "Cherry rajèata"],
        postup: "Tìstoviny uvaøíme v osolené vodì al dente (na skus). Scedíme, promícháme s kvalitním bazalkovým pestem, ozdobíme oøíšky a rajèaty a navrch nastrouháme parmazán."
    },
    {
        nazev: "Èokoládové brownie",
        ingredience: ["Hoøká èokoláda", "Máslo", "Cukr", "Vejce", "Kakao", "Hladká mouka"],
        postup: "Èokoládu rozpustíme s máslem. Pøimícháme cukr, vejce a nakonec mouku s kakaem. Tìsto nalijeme do formy a peèeme na 180 °C zhruba 20 minut, støed musí zùstat lehce vláèný."
    },
    {
        nazev: "Kuøecí kari",
        ingredience: ["Kuøecí prsa", "Kari koøení", "Kokosové mléko", "Cibule", "Zázvor", "Rýže"],
        postup: "Na oleji orestujeme cibuli a zázvor, pøidáme kostky kuøecího masa a kari koøení. Když se maso zatáhne, zalijeme ho kokosovým mlékem a dusíme 15 minut. Podáváme s jasmínovou rýží."
    },
    {
        nazev: "Avokádový toust",
        ingredience: ["Zralé avokádo", "Chléb", "Citronová šáva", "Sùl, pepø", "Chilli", "Vejce"],
        postup: "Avokádo rozmaèkáme vidlièkou, zakápneme citronem, osolíme a opepøíme. Chléb opeèeme dokøupava, namažeme avokádem a navrch položíme ztracené nebo volské oko. Posypeme chilli."
    }
];

const tlacitko = document.getElementById('btnRecepty');
const kontejner = document.getElementById('receptyContainer');

// Nejprve do HTML vygenerujeme všechny recepty (aby byly pøipravené)
recepty.forEach(recept => {
    const ingredienceList = recept.ingredience.map(ing => `<li>${ing}</li>`).join('');

    const karta = document.createElement('div');
    karta.className = 'recept-karta';
    karta.innerHTML = `
        <h3>${recept.nazev}</h3>
        <strong>Ingredience:</strong>
        <ul>${ingredienceList}</ul>
        <div class="postup-sekce">
            <strong>Pøímý postup:</strong>
            <p>${recept.postup}</p>
        </div>
    `;

    // Pøidáme funkci: Kliknutím na kartu se rozbalí/zabalí postup
    karta.addEventListener('click', () => {
        karta.classList.toggle('active');
    });

    kontejner.appendChild(karta);
});

// Hlavní tlaèítko: Funkce Zapnout / Vypnout (Toggle)
tlacitko.addEventListener('click', () => {
    // Pokud jsou recepty skryté
    if (kontejner.style.display === "none" || kontejner.style.display === "") {
        kontejner.style.display = "grid";      // Zobrazíme møížku s recepty
        tlacitko.textContent = "Skrýt recepty"; // Zmìníme text tlaèítka
    } else {
        // Pokud už jsou zobrazené
        kontejner.style.display = "none";        // Schováme je
        tlacitko.textContent = "Zobrazit recepty"; // Vrátíme pùvodní text
        
        // Bonus: Pøi zavøení hlavního menu zavøeme i všechny rozbalené postupy
        document.querySelectorAll('.recept-karta').forEach(k => k.classList.remove('active'));
    }
});
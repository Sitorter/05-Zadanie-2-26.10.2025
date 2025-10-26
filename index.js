let produkt = {
    nazwa: "Laptop X200",
    cena: 4999,
    kategoria: "Elektronika",
    dostepnosc: true
};

function wyswietlWlasciwosc(obj, pole) {
    if (pole in obj) console.log(pole + ":", obj[pole]);
    else console.log("Błąd: brak właściwości '" + pole + "'");
}

function aktualizujWlasciwosc(obj, nazwa, wartosc) {
    if (nazwa in obj) obj[nazwa] = wartosc;
    else console.log("Nie można zaktualizować – brak właściwości '" + nazwa + "'");
}

function generujRaport(obj, pola) {
    console.log("=== RAPORT ===");
    pola.forEach(p => {
        if (p in obj) console.log(p + ":", obj[p]);
        else console.log(p + ": brak danych");
    });
}

console.log("Początkowy stan:");
console.log(produkt);

wyswietlWlasciwosc(produkt, "nazwa");
wyswietlWlasciwosc(produkt, "producent");

aktualizujWlasciwosc(produkt, "cena", 4599);
aktualizujWlasciwosc(produkt, "kolor", "czarny");

generujRaport(produkt, ["nazwa", "cena", "kategoria", "dostepnosc"]);

console.log("Po aktualizacji:");
console.log(produkt);

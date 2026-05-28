import * as readline from 'readline';
import { Bicycle } from './bicycle.js';
import { beolvas } from './beolvasas.js';

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function kerdes(szoveg) {
    return new Promise(resolve => rl.question(szoveg, resolve));
}
async function szamotKer(szoveg) {
    while (true) {
        const valasz = await kerdes(szoveg);
        const szam = Number(valasz);

        if (valasz.trim() === '' || isNaN(szam)) {
            console.log("  Hiba: csak számot adhatsz meg!");
            continue;
        }
        if (szam <= 0) {
            console.log("  Hiba: az érték nem lehet 0 vagy negatív!");
            continue;
        }

        return szam;
    }
}
async function markatKer(szoveg) {
    while (true) {
        const valasz = await kerdes(szoveg);

        if (valasz.trim() === '') {
            console.log("Hiba: a márka neve nem lehet üres!");
            continue;
        }
        if (/\d/.test(valasz)) {
            console.log("Hiba: a márka neve nem tartalmazhat számot!");
            continue;
        }

        return valasz.trim();
    }
}

async function main() {
    console.log("Kerékpár adatainak bevitele");

    const brand = await markatKer("Add meg a márkát: ");
    const price = await szamotKer("Add meg az árat (Ft): ");
    const year  = await szamotKer("Add meg a gyártási évet: ");

    try {
        const kerekpar = new Bicycle(brand, price, year);
        console.log("\nSikeresen létrehozott kerékpár:");
        console.log(kerekpar.toString());
    } catch (e) {
        console.error("Hiba:", e.message);
    }

    rl.close();
    console.log("\nKerékpárok betöltése CSV-ből");
    const lista = beolvas('bicycles.csv');
    lista.forEach(k => console.log(k.toString()));
}

main();
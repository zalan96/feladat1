import { readFileSync } from 'fs';
import { Bicycle } from './bicycle.js';

export function beolvas(fajlnev) {
    const tartalom = readFileSync(fajlnev, 'utf-8');
    const sorok = tartalom.trim().split('\n');
    const adatSorok = sorok.slice(1);

    const lista = adatSorok.map(sor => {
        const [brand, price, year] = sor.split(',');
        return new Bicycle(brand.trim(), Number(price), Number(year));
    });

    return lista;
}
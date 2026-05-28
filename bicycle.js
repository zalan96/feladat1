export class Bicycle {
    constructor(brand, price, year) {
        if (!brand || brand.trim() === '' || /\d/.test(brand)) {
            throw new Error("A márka neve nem tartalmazhat számot és nem lehet üres!");
        }
        if (isNaN(price) || price <= 0) {
            throw new Error("Az ár csak pozitív szám lehet, és nem lehet 0!");
        }
        if (isNaN(year) || year > new Date().getFullYear()) {
            throw new Error("Az évszám nem lehet jövőbeli és csak szám lehet!");
        }

        this.brand = brand;
        this.price = price;
        this.year = year;
    }

    toString() {
        return `Márka: ${this.brand}, Ár: ${this.price} Ft, Gyártási év: ${this.year}`;
    }
}
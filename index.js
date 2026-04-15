"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// 2. Implémentation de la classe Voiture
class Voiture {
    make;
    model;
    year;
    // 3. Constructeur
    constructor(make, model, year) {
        this.make = make;
        this.model = model;
        this.year = year;
    }
    // 4. Méthode start
    start() {
        console.log("Car engine started");
    }
}
// 5. Création d'une instance
const maVoiture = new Voiture("Toyota", "Corolla", 2022);
// 6. Appel de la méthode
maVoiture.start();
//# sourceMappingURL=index.js.map
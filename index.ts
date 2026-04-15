// 1. Définition de l'interface Vehicule
interface Vehicule {
  make: string;   // marque
  model: string;  // modèle
  year: number;   // année

  start(): void;  // méthode qui ne retourne rien
}

// 2. Implémentation de la classe Voiture
class Voiture implements Vehicule {
  make: string;
  model: string;
  year: number;

  // 3. Constructeur
  constructor(make: string, model: string, year: number) {
    this.make = make;
    this.model = model;
    this.year = year;
  }

  // 4. Méthode start
  start(): void {
    console.log("Car engine started");
  }
}

// 5. Création d'une instance
const maVoiture = new Voiture("Toyota", "Corolla", 2022);

// 6. Appel de la méthode
maVoiture.start();
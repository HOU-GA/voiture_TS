//alert("bbbb")

//definition dinterface vehicle
interface vehicle {
    make: string;
model: string;
year: number;
start(): void
}

//definir class car
class car implements vehicle {
    make: string;
    model: string;
    year: number;
    //proprietes
    constructor(make:string, model:string, year: number) {
        this.make = make;
        this.model = model;
        this.year = year;
    }

    //la methode
    start(): void{
        console.log("Moteur demarré")
        console.log(`le moteur de ${this.make} de la ${this.model} a demarré`)
    }

}

//creation des instance

// Voiture électrique 2023
let car1 = new car("Tesla", "Model Y", 2023);

// Voiture hybride 2024
let car2 = new car("Toyota", "Prius 5th Gen", 2024);

// Voiture autonome 2025
let car3 = new car("Waymo", "Driverless", 2025);

// SUV électrique premium 2024
let car4 = new car("Rivian", "R1S", 2024);

//appelé la methode start
car1.start();
car2.start();
car3.start();
car4.start();


class Car {
  protected make: string;

  constructor(make: string) {
    this.make = make;
  }

  drive(): void {
    console.log(`Driving a ${this.make}`);
  }
}

class ElectricCar extends Car {
  batteryLife: number;

  constructor(make: string, batteryLife: number) {
    super(make);
    this.batteryLife = batteryLife;
  }

  charge(): void {
    console.log(`Charging the ${this.make}`);
  }
}

const myElectricCar = new ElectricCar("Tesla", 100);
myElectricCar.drive();
myElectricCar.charge();

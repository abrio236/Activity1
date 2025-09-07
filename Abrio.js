const sectionA = ["Anna", "Brian", "Charlie"];
const sectionB = ["Diana", "Ethan"];

let combined = [...sectionA, ...sectionB, "Faith"];
console.log("ALL Students:", combined);

const car = {
  brand: "Toyota",
  model: "Corolla",
  year: 2020,
  owner: {
    name: "Alex",
    age: 30,
  },
};

let {brand, model, year} = car;
console.log("Car", car.brand, car.model, (car.year));
let {name, age} = car.owner;
console.log("Owner", car.owner.name, car.owner.age);

const grades = [75, 80, 90];
const updatedGrades = grades.map (grades => grades + 5);
console.log("UpdatedGrades:", (updatedGrades));



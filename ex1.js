//*EX1

let p1 = {
  name: "David",
  age: 29,
  city: "Los Angeles",
};

let p2 = {
  name: "Anne",
  age: 29,
  city: "Los Angeles",
};

if (p1.age === p2.age) {
  let sameCityStr = " but couldn't";
  if (p1.city === p2.city) {
    sameCityStr = "";
  }
  console.log(p1.name + " wanted to date " + p2.name + sameCityStr);
}

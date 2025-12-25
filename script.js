let array = [10, 20, 30, 40, 50];
document.body.innerHTML = array.map((number) => `<p>${number}</p>`).join("");
const array2 = array.map((num) => num * 2);
console.log(array);
console.log(array2);
let object = [
  { name: "Alice", age: 25, city: "Paris", hobbies: ["coding", "philosophy"] },
  { name: "Madara", age: 24, city: "Paris", hobbies: ["coding", "gaming"] },
  { name: "Maria", age: 23, city: "London", hobbies: ["Art", "philosophy"] },
  {
    name: "Charlie",
    age: 35,
    city: "New York",
    hobbies: ["hiking", "swimming"],
  },
];
document.body.innerHTML = object
  .filter((user) => user.age <= 25)
  .filter(
    (user) => user.hobbies.includes("coding") || user.hobbies.includes("Art")
  )
  .sort((a, b) => a.name.localeCompare(b.name))
  .map(
    (user) =>
      `   <div class="user-card">
    <h2>${user.name}</h2>
    <p>Age: ${user.age}</p>
    <p>City: ${user.city}</p>
    <p>Hobbies: ${user.hobbies.join(", ")}</p>
    </div>
    `
  )
  .join("");
let date = new Date();
let timestamp = Date.parse(date);
console.log(timestamp);
// IsoString
console.log(date.toISOString());
let iso = date.toISOString();
function dateParser(chaine) {
  let newdate = new Date(chaine).toLocaleDateString("DE-de", {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "numeric",
    minute: "numeric",
    second: "numeric",
  });
  return newdate;
}
console.log(dateParser(iso));
let moreData = {
    Character: ["John Marston","Arthur Morgan"],
    Location: ["New Austin","West Elizabeth"],
    Weapon: ["Revolver","Rifle"]
}
const {Character} = moreData;
console.log(Character);
const {Location} = moreData;
console.log(Location);
const {Weapon} = moreData;
console.log(Weapon);
let [a,b] = Character;
let [c,d] = Location;
// console.log(a + " is in " + c);
// console.log(b + " is in " + d);
// let a2 = moreData.Character[0];
// console.log(a);
// console.log(a2);
const DateDestructuring = (chaine) => {
    let newDate = chaine.split("T")[0];
    let [year, month, day] = newDate.split("-");
    return [day, month, year].join("/");
}
console.log(DateDestructuring(iso));
let mail = "maherghazzawi555@gmail.com";
// console.log(mail.search(/maher/));
// console.log(mail.replace(/555/,2));
// console.log(mail.match( /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|.(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/));












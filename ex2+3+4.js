//*EX2

let myList = [
  {
    name: "Die Hard",
    genre: "Action",
    releaseDate: "1988",
    actors: ["Bruce Willis", "Alan Rickman", "Alexander Godunov"],
  },
  {
    name: "Fight Club",
    genre: "Psychological Thriller",
    releaseDate: "1999",
    actors: ["Brad Pitt", "Edward Norton", "Helena Bonham Carter", "Meat Loaf Aday", "Jaret Leto"],
  },
];

console.log(myList);

myList[0].actors.push("Bonnie Bedelia");

myList.splice(1, 1);

console.log(myList);

//*EX3

let tools = [
  {
    name: "Wrench",
    isElectric: false,
    material: "Metal",
  },
  {
    name: "Drill",
    isElectric: true,
    material: "Plastic",
  },
];

myList.push(...tools);
console.log(myList);

//*EX4

let library = {
  books: [
    {
      title: "Harry Potter and the Philosopher's Stone",
      author: "J.K. Rowling",
    },
    {
      title: "The Hobbit",
      author: "J.R.R. Tolkien",
    },
    {
      title: "Coding For Dummies",
      author: "Nikhil Abraham",
    },
  ],
};

myList.push(...library.books);
console.log(myList);

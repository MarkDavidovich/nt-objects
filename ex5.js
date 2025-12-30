//* EX5

const reservations = {
  bob: { claimed: false },
  ted: { claimed: true },
};

const name = "Bob";

let normalizedName = name.toLowerCase();

if (reservations[normalizedName]) {
  if (reservations[normalizedName].claimed) {
    console.log("Hmm, somebody has claimed this reservation.");
  } else if (!reservations[normalizedName].claimed) {
    console.log("Welcome, " + name + " ,have a great time.");
    reservations[normalizedName].claimed = true;
  }
} else {
  // console.log("You have no reservation.");
  //* EX5.1
  reservations[normalizedName] = { claimed: true };
}

console.log(reservations);

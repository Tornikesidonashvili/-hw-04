const age = 16;
const isStudent = true;
const studentPrice = 7;
const childPrice = 5;
const humanTicket = 10;
let session = age <= 18 ? "Enjoy the cartoon" : "Enjoy the movie!";
if (age <= 12) {
  console.log(`Ticket: ${childPrice}   GEL: ${session}`);
} else if (isStudent) {
  console.log(`Ticket: ${studentPrice} GEL: ${session}`);
} else {
  console.log(`Ticket: ${humanTicket}  GEL: ${session}`);
}

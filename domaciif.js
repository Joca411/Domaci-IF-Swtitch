let temperatura = 28; // Trenutna temperatura u stepenima Celzijusa

if (temperatura < 15) {
	console.log("Hladno je");
} else if (temperatura >= 15 && temperatura <= 25) {
	console.log("Umereno je");
} else {
	console.log("Vruće je");
}

let dobaDana = "popodne"; // Može biti "jutro", "popodne", ili "veče"

if (dobaDana === "jutro") {
	console.log("Dobro jutro");
} else if (dobaDana === "popodne") {
	console.log("Dobar dan");
} else if (dobaDana === "veče") {
	console.log("Dobro veče");
} else {
	console.log("Nepoznato doba dana");
}

let godineRada = 1; // Godine rada radnika

if (godineRada < 2) {
	console.log("Pocetnik");
} else if (godineRada >= 2 && godineRada <= 5) {
	console.log("Iskusan radnik");
} else {
	console.log("Veteran");
}

let age = 18; // Godine punolestvo
if (age < 12) {
	console.log("Child");
} else if (age >= 12 && age <= 18) {
	console.log("Teen");
} else {
	console.log("Adult");
}

let dayOfWeek = "Monday"; // Dan u nedelji

switch (dayOfWeek) {
	case "Saturday":
	case "Sunday":
		console.log("It's a weekend!");
		break;
	case "Monday":
	case "Tuesday":
	case "Wednesday":
	case "Thursday":
	case "Friday":
		console.log("It's a weekday.");
		break;
	default:
		console.log("Invalid day");
}

let score = 45; // Broj poena

if (score < 50) {
	console.log("Fail");
} else if (score >= 50 && score <= 75) {
	console.log("Pass");
} else {
	console.log("Excellent");
}

// -------Problem 01--------
function totalFine(fare) {
  // You have to write your code here
  if (fare <= 0 || typeof fare !== "number") {
    return "Invalid";
  }
  else {
    return fare + fare * (20 / 100) + 30;
  }
}


// ---------Problem 02---------
function onlyCharacter(str) {
  // You have to write your code here
  if (typeof str === "string") {
    return str.replaceAll(" ", "").toUpperCase();
  }
  else {
    return "Invalid";
  }
}



// --------Problem 03---------
function bestTeam(player1, player2) {
  // You have to write your code here
  if ((typeof player1 === "object") && (typeof player2 === "object")) {
    let total1 = player1.foul + player1.cardY + player1.cardR;
    let total2 = player2.foul + player2.cardY + player2.cardR;
    if (total1 < total2) {
      return player1.name;
    }
    else if (total1 === total2) {
      return "Tie";
    }
    else {
      return player2.name;
    }
  }
  else {
    return "Invalid";
  }
}









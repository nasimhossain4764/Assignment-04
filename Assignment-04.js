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




// --------Problem 04---------
function isSame(arr1, arr2) {
  // You have to write your code here
  if (!Array.isArray(arr1) || !Array.isArray(arr2)) {
    return "Invalid";
  }
  else if (arr1.length === arr2.length) {
    for (let i = 0; i < arr1.length; i++) {
      if (arr1[i] !== arr2[i]) {
        return false;
      }
    }
    return true;
  }
  else {
    return false;
  }
}





// --------Problem 05---------
function resultReport(marks) {
  // You have to write your code here
  if (!Array.isArray(marks)) {
    return "Invalid";
  }
  let total = 0, pass = 0, fail = 0;
  for (let i = 0; i < marks.length; i++) {
    let mark = marks[i];
    total = total + mark;

    if (mark >= 40) {
      pass = pass + 1;
    }
    else {
      fail = fail + 1;
    }
  }
  let finalScore = marks.length === 0 ? 0 : Math.round(total / marks.length);
  return {
    finalScore: finalScore,
    pass: pass,
    fail: fail
  };
}









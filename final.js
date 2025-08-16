function totalFine(fare) {
  if (fare <= 0 || typeof fare !== "number") {
    return "Invalid";
  }
  let fine = fare + fare * (20 / 100) + 30;
  return fine;
}

function onlyCharacter(str) {
  if (typeof str !== "string") {
    return "Invalid";
  }
  let inputStr = str;
  let noSpaceStr = inputStr.replaceAll(" ", "");
  let upperCaseStr = noSpaceStr.toUpperCase();
  return upperCaseStr;
}

function bestTeam(player1, player2) {
  if (typeof player1 !== "object" || typeof player2 !== "object") {
    return "Invalid";
  }
  count1 = player1.foul + player1.cardY + player1.cardR;
  count2 = player2.foul + player2.cardY + player2.cardR;
  if (count1 === count2) {
    return "Tie";
  }
  if (count1 < count2) {
    return player1.name;
  } else {
    return player2.name;
  }
}

function isSame(arr1, arr2) {
  if (!Array.isArray(arr1) || !Array.isArray(arr2)) {
    return "Invalid";
  }
  if (arr1.length !== arr2.length) {
    return false;
  }
  for (let i = 0; i < arr1.length; i++) {
    if (arr1[i] !== arr2[i]) {
      return false;
    }
  }
  return true;
}

function resultReport(marks) {
  if (!Array.isArray(marks)) {
    return "Invalid";
  }
  let sum = 0;
  let pass = 0;
  let fail = 0;
  if (marks.length === 0) {
    return {
      finalScore: sum,
      pass,
      fail,
    };
  }
  for (let mark of marks) {
    sum = sum + mark;
    if (mark > 40) {
      pass++;
    } else {
      fail++;
    }
  }
  let finalScore = sum / marks.length;
  let result = {
    finalScore: Math.round(finalScore),
    pass: pass,
    fail: fail,
  };
  return result;
}

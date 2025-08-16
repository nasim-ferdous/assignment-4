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
console.log(resultReport(100));

const emptyArray = [];
const numberValue = Number(emptyArray); // numberValue will be 0

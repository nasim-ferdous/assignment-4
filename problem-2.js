function onlyCharacter(str) {
  if (typeof str !== "string") {
    return "Invalid";
  }
  let inputStr = str;
  let noSpaceStr = inputStr.replaceAll(" ", "");
  let upperCaseStr = noSpaceStr.toUpperCase();
  return upperCaseStr;
}
console.log(onlyCharacter(true));

function findNeedle(haystack) {
  // find the "needle" string in the array
  // matching each element of the haystack array with needle string
  // and return
  for (let i = 0; i < haystack.length; i++) {
    if (typeof haystack[i] === "string" && haystack[i] === "needle") return "found the needle at position " + i;
  }
  
  return "";
}

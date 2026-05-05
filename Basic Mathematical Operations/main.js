function basicOp(operation, value1, value2){
  // evalue the operation given by this function variable
  // then decide what operation do to the two values given
  if (operation == '+') {
     return value1 + value2;
  }
  else if (operation == '-') {
      return value1 - value2;
  }
  else if (operation == '*') {
      return value1 * value2
  }
  else {
       return value1/value2
  }
  return 0;
}

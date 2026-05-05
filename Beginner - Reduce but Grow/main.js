function grow(x){
   /* [!] The elements on the array are modified: Low integrity algorithm [!] 
    The algortihm takes the elements in the array and multiplies it in a manner that
    the result (of the mult) is saved in the next element of the given array
    and then multiplies the content of the next  element eith the following
    element of the next elemnt in the given array 
   */
   for (let i = 0; i <= x.length-2; i++){ 
       x[i+1] *= x[i];
   }
   return x[x.length-1];
}

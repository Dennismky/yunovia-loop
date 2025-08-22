// 🧠 Coding Assessment – August 2025 1st edition individual assessment.
// i want to eatttttt

// A block is defined as a word consisting of only one type of letter. For example, aaaa and xx are valid blocks, while bbbcc (two different letters) and xyz (three different letters) are not.

// You are given a string S of length N, where S consists only of lowercase English letters. The task is to delete as few letters as possible from S so that the resulting word is composed of at most three blocks.

// Write a function:

// class Solution { 
//     public int solution(String S); 
// }


// The function should return the length of the longest word that can be obtained after deletions, such that the word contains no more than three blocks.

// Examples

// Input: S = "aabacbba"
// Output: 6
// One possible solution is deleting the letters at positions 2 and 7, resulting in "aaacbb" which forms three blocks: "aaa | c | bb". Other valid solutions of length 6 include "aaa | bb | a" and "aa | bbb | a".

// Input: S = "aabxbaba"
// Output: 6
// By deleting 'x' and the last 'b', we obtain "aabbaa", which forms three blocks: "aa | bb | aa". Another valid solution is "aa | bbb | a".

// Input: S = "xxxyxxyyyxyyy"
// Output: 11
// By deleting the first 'y' and the last 'x', the result is "xxxxxyyyyyy", which contains only two blocks: "xxxxx | yyyyyy". This is the only valid solution.

// Input: S = "atheaxbtheb"
// Output: 5
// The only possible solution is "aa | x | bb".

// Constraints

// 3 ≤ N ≤ 200,000

// S consists only of lowercase English letters (a–z).

// The algorithm must be efficient to handle large inputs.

// function count(s){
//   let blocks = 1;
//   for(let i=1;i<s;i++){

//   }
// }

// function printNum(){
//   num =1;
//   for(let i=1;i<= 5;i++){
//     console.log(i);
//   }
// };
// printNum();


// function printNum(){
//     num =1;
//     for(let i=1; i<=5; i++){
//         console.log(i);
//     }
// }
// printNum();


// function printEven(){
//     num =1;
//     for(let i=1; i<=10; i++){
//         if (i%2 ===0){
//              console.log(i);
//         }
        
//     }
// }
// printEven();

// function addAll(){
//     let sum=0;
//     for (let i=0; i<=5; i++){
//         sum= sum+i;
        
//     }
//     console.log(sum);
// }
// addAll();

// function sumEven(){
//     sum=0
//     for(let i=1; i<=10; i++){

//         if(i%2 === 0){
//            sum=sum+i
           
//         }
//     }
//     console.log(sum);
// }
// sumEven();

// function factorial(n){
//     result =1;
//     for(let i =1; i<=n; i++){
//        result=result*i
//     }
//     console.log(result)
// }
// factorial(5);

// function sumUpTo(n){
//     sum =0;
//     for(let i=1;i<= n; i++){
//         sum = sum+i
//     }
//     console.log(sum)
// }
// sumUpTo(5)

function summation(arr) {
    let maxSum = 0;

    for (let i = 0; i <= arr.length - 3; i++) {
        let sum = arr[i] + arr[i+1] + arr[i+2];  
        if (sum > maxSum) {
            maxSum = sum;  
        }
    }

    console.log(maxSum);
}
summation([1, 2, 3, 4, 5, 6]);
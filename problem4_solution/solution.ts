// Solution 1: Iterative Method
// Time Complexity: O(n)
// Space Complexity: O(1)
function sum_to_n_a(n: number): number {
  let sum = 0;
  for (let i = 1; i <= n; i++) {
    sum += i;
  }
  return sum;
}

// Solution 2: Mathematical Formula
// Time Complexity: O(1)
// Space Complexity: O(1)
function sum_to_n_b(n: number): number {
  return (n * (n + 1)) / 2;
}

// Solution 3: Recursive Method
// Time Complexity: O(n)
// Space Complexity: O(n) due to call stack
function sum_to_n_c(n: number): number {
  if (n <= 1) return n;
  return n + sum_to_n_c(n - 1);
}

// solution 

const n = 5;

console.log("sum_to_n_a:", sum_to_n_a(n));
console.log("sum_to_n_b:", sum_to_n_b(n));
console.log("sum_to_n_c:", sum_to_n_c(n));
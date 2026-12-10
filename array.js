let scores = [75, 82, 45, 90, 68, 55, 95, 40, 72, 88];

// Highest score
let highest = Math.max(...scores);

// Lowest score
let lowest = Math.min(...scores);

// Average score
let total = scores.reduce((sum, score) => sum + score, 0);
let average = total / scores.length;

// Number of students who passed (50 and above)
let passed = scores.filter(score => score >= 50).length;

// Display results
console.log("Scores:", scores);
console.log("Highest score:", highest);
console.log("Lowest score:", lowest);
console.log("Average score:", average);
console.log("Number passed:", passed);
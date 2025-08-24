let days = [1, 0, 1, 1, 0, 0, 1, 1, 1, 0];
let k = 2;

function longestProductiveStreak(days, k) {
    let maxLength = 0;

    for (let i = 0; i < days.length; i++) {
        let zeros = 0;
        for (let j = i; j < days.length; j++) {
            if (days[j] === 0) {
                zeros++;
            }
            if (zeros > k) {
                break;  
            }
            maxLength = Math.max(maxLength, j - i + 1);
        }
    }

    return maxLength;
}

console.log(longestProductiveStreak(days, k));  
const bonusScore = (scores) => {
    if (!Array.isArray(scores) || scores.length === 0 || !scores.every(elem => typeof elem === "number" && elem >= 0)) {
        return "Invalid"
    }

    const updatedTotalScore = scores.map(score => score + 10)
        .reduce((total, score) => total + score, 0);
    return updatedTotalScore;
}
console.log(bonusScore([10, 20, 0, 10, 30]));
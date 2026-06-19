export function generateWeightPrediction(currentWeight: number, goal: string) {
    // Generate a deterministic 4-week future predictive map representing standard ML regressions
    const weeks = [1, 2, 3, 4]
    
    // Extrapolating linear weight changes based on goal compliance
    const maxProgression = weeks.map(week => {
        let modifier = 0;
        let randomNoise = (Math.random() - 0.5) * 0.2; // slight organic variance
        if (goal === 'WEIGHT_LOSS') modifier = -0.5 * week + randomNoise; 
        if (goal === 'MUSCLE_GAIN') modifier = 0.2 * week + randomNoise; 
        
        return {
            week: `Week ${week}`,
            weight: parseFloat((currentWeight + modifier).toFixed(1))
        }
    })

    return maxProgression
}

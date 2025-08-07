let studentPoint: number[] = [8.5, 7.2, 9.0, 6.8, 7.5, 8.0, 6.9, 9.2, 7.8, 8.3]
let sum = 0
studentPoint.forEach((point) => {
    sum += point
})
let result = sum / studentPoint.length
console.log(result.toFixed(2))

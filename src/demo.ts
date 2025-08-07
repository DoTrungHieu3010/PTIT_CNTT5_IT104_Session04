let newStudent: student

//union type
type scoreType = number | string
let score: scoreType 
// score = "Ten"

//intersection type
type Subject = {
    subjectName : string
    score: number
}
type studentWithSubject = student & Subject
let st:studentWithSubject
st = {
    id: 1,
    name: "An",
    subjectName: "Math",
    score: 10
}

//type guard
if(typeof score === "number"){
    let total = score + 6
}
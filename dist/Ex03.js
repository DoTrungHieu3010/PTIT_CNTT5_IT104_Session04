let student = [
    { name: "ten", age: 18, email: "ten@gmail.com" },
    { name: "nine", age: 18, email: "nine@gmail.com" }
];
function display(student) {
    student.forEach((i) => {
        console.log(`Tên tôi là [${i.name}], tôi [${i.age}] tuổi và email của tôi là [${i.email}]`);
    });
}
display(student);
export {};

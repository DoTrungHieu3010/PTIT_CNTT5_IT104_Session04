let number;
function handleUnionType(number) {
    typeof number === "string" ? console.log(number.length) : (number % 2 == 0) ? console.log("Day la so chan") : console.log("Day la so le");
}
handleUnionType("hello");
handleUnionType(23);
export {};

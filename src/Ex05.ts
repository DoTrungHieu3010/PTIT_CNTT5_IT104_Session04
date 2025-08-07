type Person = {
    name: string,
    age: number
}

type Employee = {
    employee: string,
    department: string
}

type StaffMember = Person & Employee

let st: StaffMember
st = {
    name : "A",
    age : 18,
    employee: "EMP001",
    department: "Ke toan"
}

function printStaffInfo (staff: StaffMember): void {
    console.log(`Nhân viên: ${staff.name} (${staff.age} tuổi) , Mã nhân viên: ${staff.employee} - Phòng: ${staff.department}`);
}
printStaffInfo(st)
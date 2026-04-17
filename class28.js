let x=[1,2,3,4,5,6];
console.log(x[5]);
console.log(x);
for(let i=0;i<x.length;i++){
    console.log(x[i]);
}
console.log("Length of x:" + x.length);

let students=[
    {
    name:"John",
    age:20,
    email:"john@gmail.com"

},
{
    name:"Mark Jackerbag",
    age:8,
    email:"mark@gmail.com",
    phone:[{phone1: "0537575"}, {phone2: "66565"}]
}
]
console.log(students);
console.log(students[1]);
console.log(students[1].age);
for(let j=0;j<students.length;j++){
    console.log(students[j].name);
    console.log(students[j].age);
    console.log(students[j].email);
}

console.log(students[0].phone);
console.log(students[1].phone);

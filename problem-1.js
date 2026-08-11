const studentIntroduction = (student) => {
  if (
    typeof student !== "object" ||
    student === null ||
    Array.isArray(student)
  ) {
    return "Invalid";
  }

  let { name, age, course } = student;

  if (
    typeof name !== "string" ||
    typeof age !== "number" ||
    age < 0 ||
    typeof course !== "string"
  ) {
    return "Invalid";
  }

  name = name.trim();
  course = course.trim();

  if (name === "" || course === "") {
    return "Invalid";
  }

  return `My name is ${name}. I am ${age} years old. I am learning ${course}.`;
};

console.log(studentIntroduction([]));
console.log(studentIntroduction("Hakua"));
console.log(studentIntroduction({}));
console.log(studentIntroduction({ name: "Kafi", age: 18 }));
console.log(
  studentIntroduction({ name: "Kafi", age: 18, course: "   Python    " }),
);
console.log(studentIntroduction({ name: "  ", age: 18, course: "" }));
console.log(studentIntroduction({ name: " Kamal", age: 18, course: "Math" }));

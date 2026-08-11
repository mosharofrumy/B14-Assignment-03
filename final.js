//***** Problem Solving 01 *****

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

//***** Problem Solving 02 *****

const filterActiveUsers = (users) => {
  if (!Array.isArray(users) || users.length === 0) {
    return "Invalid";
  }
  if (
    users.some(
      (user) =>
        typeof user !== "object" ||
        user === null ||
        Array.isArray(user) ||
        !Object.hasOwn(user, "isActive"),
    )
  ) {
    return "Invalid";
  }

  const activeUserList = users.filter((user) => user.isActive == true);
  return activeUserList;
};

//***** Problem Solving 03 *****

const countHashtags = (caption) => {
  if (typeof caption !== "string") {
    return "Invalid";
  }
  const tags = caption
    .split(" ")
    .filter((word) => word.startsWith("#") && word.length > 1)
    .map((word) => word.slice(1));
  return {
    hashtagCount: tags.length,
    longestTag: tags.reduce((a, b) => (b.length > a.length ? b : a), ""),
  };
};

//***** Problem Solving 04 *****

const bonusScore = (scores) => {
  if (
    !Array.isArray(scores) ||
    scores.length === 0 ||
    !scores.every((elem) => typeof elem === "number" && elem >= 0)
  ) {
    return "Invalid";
  }

  const updatedTotalScore = scores
    .map((score) => score + 10)
    .reduce((total, score) => total + score, 0);
  return updatedTotalScore;
};

//***** Problem Solving 05 *****

function generateLeaderboard(students) {
  if (!Array.isArray(students) || students.length === 0) {
    return "Invalid";
  }
  if (
    students.some(
      (student) =>
        typeof student !== "object" ||
        student === null ||
        typeof student.name !== "string" ||
        typeof student.score !== "number" ||
        student.score < 0,
    )
  ) {
    return "Invalid";
  }
  const qualified = students.filter((student) => student.score >= 70);

  const names = qualified.map((student) => student.name.toUpperCase());

  return names.slice(0, 3);
}

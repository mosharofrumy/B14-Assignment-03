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
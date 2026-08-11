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
console.log(filterActiveUsers([null]));

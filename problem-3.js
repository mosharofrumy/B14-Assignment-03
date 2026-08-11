const countHashtags =(caption) => {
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
}

console.log(countHashtags([]));
console.log(countHashtags({}));
console.log(countHashtags([{}]));
console.log(countHashtags([null]));
console.log(countHashtags([{name:"kamal"}]));
console.log(countHashtags([{}]));
console.log(countHashtags( "My name is #100hastag"));
console.log(countHashtags("your name is cull bull pandey. #Salman Khan"));
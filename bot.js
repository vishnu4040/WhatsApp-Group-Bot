function checkMessage(message, isAdmin) {
  const linkPattern = /(https?:\/\/|www\.|chat\.whatsapp\.com\/)/i;

  if (isAdmin) {
    return "Admin message allowed";
  }

  if (linkPattern.test(message)) {
    return "Link detected - deletion required";
  }

  return "Message allowed";
}

console.log(checkMessage("Hello everyone", false));
console.log(checkMessage("https://example.com", false));
console.log(checkMessage("https://example.com", true));
module.exports = { checkMessage };

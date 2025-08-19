export default function greet(name?: string) {
  if (!name) {
    name = "World";
  }
  console.log("Hello " + name + "!");
  return "Hello " + name + "!";
}

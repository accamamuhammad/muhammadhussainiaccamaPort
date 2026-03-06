export async function getJoke() {
  const res = await fetch("https://official-joke-api.appspot.com/jokes/programming/random");

  if (!res.ok) {
    throw new Error("Failed to fetch Joke");
  }

  return res.json();
}
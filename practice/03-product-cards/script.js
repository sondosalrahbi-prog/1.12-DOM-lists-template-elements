// Task 3: productCards (Medium)
// Show every course as a card.
//
// - For each course create a div with the class "card".
// - Inside it add an h3 with the title and a p with "N lessons".
// - Append the cards to #grid.
//
// Expected result:
// Three cards, each with a title and a number of lessons.

const courses = [
  { title: "HTML", lessons: 4 },
  { title: "CSS", lessons: 6 },
  { title: "JavaScript", lessons: 10 },
];
const grid = document.querySelector("#grid")


courses.forEach(course => {
  const card = document.createElement("div");
  card.classList.add("card");
  const h3 = document.createElement("h3")
  h3.textContent = course.title
  const p = document.createElement("p")
  p.textContent =` ${course.lessons} lessons`

  card.append(h3, p)
  grid.append(card);
})


// your code

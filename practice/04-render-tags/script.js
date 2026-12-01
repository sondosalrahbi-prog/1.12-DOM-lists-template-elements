// Task 4: renderTags (Medium)
// Show every project as a card with tags and a link.
//
// - For each project create a div with the class "card" and an h3 with the title.
// - For each tag create a span with the class "tag" and append it to the card. Use a second forEach.
// - Create a link with the text "Open" and the href from url, and append it to the card.
// - Append the cards to #grid.
//
// Expected result:
// Two cards. Each has a title, its tags and a link.

const projects = [
  { title: "Shop", tags: ["HTML", "CSS"], url: "https://example.com/shop" },
  { title: "Weather", tags: ["JavaScript"], url: "https://example.com/weather" },
];

// your code
 
projects.forEach(project => {
  const card = document.createElement("div");
  card.classList.add("card");

  const h3 = document.createElement("h3")
  h3.textContent = project.title
card.append(h3)

project.tags.forEach(tag => {
  const span = document.createElement("span")
  span.classList.add("tag")
  span.textContent = tag

  card.append(span)
})

const aLink = document.createElement("a")

aLink.href = project.url;
aLink.textContent ="Open";
card.append(aLink);

  grid.append(card);

})
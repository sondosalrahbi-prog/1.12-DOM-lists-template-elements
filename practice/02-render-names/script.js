// Task 2: renderNames (Easy)
// Show every name from the array in the list.
//
// - Use forEach.
// - Create one li for each name.
//
// Expected result:
// The list shows the four names.

const students = ["Aisha", "Omar", "Sara", "Ali"];
const list = document.querySelector("#list")

students.forEach((student) => {
    const item = document.createElement("li");
    item.textContent = `${student}`
    list.append(item);

    
})

// your code

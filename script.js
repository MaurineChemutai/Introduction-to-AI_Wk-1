// Sample course data
const courses = [
  {
    id: 1,
    title: "HTML Basics",
    description: "Learn the building blocks of web development with HTML.",
    lessons: ["Introduction", "Tags & Elements", "Links and Images"],
    completed: false,
  },
  {
    id: 2,
    title: "CSS Fundamentals",
    description: "Style your web pages beautifully with CSS.",
    lessons: ["Selectors", "Box Model", "Flexbox & Grid"],
    completed: false,
  },
  {
    id: 3,
    title: "JavaScript for Beginners",
    description: "Make your websites interactive with JavaScript.",
    lessons: ["Variables", "Functions", "DOM Manipulation"],
    completed: false,
  },
];

const coursesDiv = document.getElementById("courses");
const courseListSection = document.getElementById("course-list");
const courseDetailSection = document.getElementById("course-detail");
const courseInfoDiv = document.getElementById("course-info");
const backBtn = document.getElementById("back-btn");

// Display all courses
function loadCourses() {
  coursesDiv.innerHTML = "";
  courses.forEach((course) => {
    const card = document.createElement("div");
    card.className = "course-card";
    card.innerHTML = `
      <h3>${course.title}</h3>
      <p>${course.description}</p>
      <p><strong>Status:</strong> ${course.completed ? "✅ Completed" : "⏳ In Progress"}</p>
    `;
    card.addEventListener("click", () => showCourseDetails(course.id));
    coursesDiv.appendChild(card);
  });
}

// Show course details
function showCourseDetails(id) {
  const course = courses.find((c) => c.id === id);
  if (!course) return;

  courseListSection.classList.remove("active");
  courseDetailSection.classList.add("active");

  courseInfoDiv.innerHTML = `
    <h2>${course.title}</h2>
    <p>${course.description}</p>
    <h4>Lessons:</h4>
    <ul>${course.lessons.map((l) => `<li>${l}</li>`).join("")}</ul>
    <button id="complete-btn">${course.completed ? "Completed ✅" : "Mark as Completed"}</button>
  `;

  document.getElementById("complete-btn").addEventListener("click", () => markCompleted(id));
}

// Mark course as completed
function markCompleted(id) {
  const course = courses.find((c) => c.id === id);
  if (course) {
    course.completed = true;
    alert(`🎉 You completed "${course.title}"!`);
    showCourseDetails(id);
    loadCourses();
  }
}

// Back button
backBtn.addEventListener("click", () => {
  courseDetailSection.classList.remove("active");
  courseListSection.classList.add("active");
});

// Initialize
courseListSection.classList.add("active");
loadCourses();

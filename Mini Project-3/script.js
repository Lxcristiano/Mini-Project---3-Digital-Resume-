const resume = {
    name: "Lakshmi Narayanan",
    role: "Full Stack Developer",
    summary: "Passionate developer learning FSD at GUVI.",
    skills: ["HTML", "CSS", "JavaScript", "Git", "Responsive Design"],
    education: [
        "B.Tech in Computer Science – Hindustan Institute of Technology",
        "12th Standard – State Board",
        "10th Standard – State Board"
    ],
    projects: [
        "Digital Resume Website (HTML/CSS/JS)",
        "To-Do App using JavaScript",
        "Weather App using API"
    ],
    email: "example@gmail.com"
};

document.getElementById("name").innerText = resume.name;
document.getElementById("role").innerText = resume.role;
document.getElementById("summary").innerText = resume.summary;
document.getElementById("email").innerText = resume.email;

resume.skills.forEach(s => {
    document.getElementById("skills").innerHTML += `<li>${s}</li>`;
});

resume.education.forEach(e => {
    document.getElementById("education").innerHTML += `<li>${e}</li>`;
});

resume.projects.forEach(p => {
    document.getElementById("projects").innerHTML += `<li>${p}</li>`;
});

// Theme toggle
const btn = document.getElementById("themeToggle");
btn.onclick = () => {
    document.body.classList.toggle("dark");
};

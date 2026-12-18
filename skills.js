export const groups = {
  "Web Development": ["JavaScript", "React", "Node.js", "WordPress", "HTML & CSS"],
  "Graphic Design": ["Logo Design", "Brand Identity", "Adobe Illustrator", "Poster Design"],
  "Mobile App Development": ["Flutter", "Android Development", "iOS Development"],
  "Digital Marketing": ["SEO", "Social Media Marketing", "Google Ads", "Email Marketing"],
  "Video Editing": ["Premiere Pro", "DaVinci Resolve", "Short-form Editing"],
  "Writing & Translation": ["Copywriting", "Content Writing", "Translation"],
  "Data Science & Analytics": ["Python", "SQL", "Power BI", "Excel"],
  "AI & Machine Learning": ["Deep Learning", "Natural Language Processing", "Computer Vision"],
  "UI/UX Design": ["Figma", "Prototyping", "User Research"],
  "Photography": ["Product Photography", "Event Photography", "Photo Retouching"],
  "Cybersecurity": ["Security Awareness", "Risk Assessment", "Network Security"],
  "3D Design & Animation": ["Blender", "3D Modeling", "Motion Graphics"],
  "Virtual Assistance": ["Data Entry", "Calendar Management", "Customer Support"],
  "Business & Consulting": ["Market Research", "Business Planning", "Project Management"],
  "Education & Tutoring": ["Math Tutoring", "Physics Tutoring", "Coding Lessons"]
};
export const categories = Object.keys(groups);
const names = Object.values(groups).flat();
const key = s => s.toLowerCase();
export function splitSkills(value) {
  const seen = new Set();
  return String(value || "").split(",").map(s => s.trim()).filter(s => {
    if (!s || seen.has(key(s))) return false;
    seen.add(key(s)); return true;
  }).map(s => names.find(n => key(n) === key(s)) || s);
}
export function matchesCategory(f, category) {
  return !category || f.category === category ||
    splitSkills(f.skills).some(s => groups[category]?.includes(s));
}
export function installSkills() {
  const list = document.createElement("datalist");
  list.id = "known-skills";
  for (const name of names) list.append(new Option(name, name));
  document.body.append(list);
  document.querySelector("#explore-skill").setAttribute("list", list.id);
  const saved = document.querySelector("#profile-skills");
  if (!saved) return;
  const input = document.querySelector("#new-skill");
  const tags = document.querySelector("#chosen-skills");
  const picker = document.querySelector("#skill-picker");
  for (const [category, skills] of Object.entries(groups)) {
    const group = document.createElement("optgroup");
    group.label = category;
    for (const skill of skills) group.append(new Option(skill, skill));
    picker.append(group);
  }
  function draw(values) {
    saved.value = values.join(", ");
    tags.replaceChildren();
    for (const value of values) {
      const tag = document.createElement("button");
      tag.type = "button";
      tag.textContent = value + " ×";
      tag.setAttribute("aria-label", "Remove " + value);
      tag.onclick = () => { draw(values.filter(s => s !== value)); input.focus(); };
      tags.append(tag);
    }
    for (const option of picker.options) option.disabled = values.includes(option.value);
    picker.value = "";
    document.querySelector("#skill-count").textContent = String(values.length);
  }
  function commit() {
    const next = splitSkills(saved.value + "," + input.value);
    const error = next.some(s => s.length > 40) ? "Each skill can have up to 40 characters." :
      next.join(", ").length > 2000 ? "Your combined skills exceed 2,000 characters." : "";
    input.setCustomValidity(error);
    if (error) { input.reportValidity(); return false; }
    draw(next); input.value = ""; return true;
  }
  input.oninput = () => input.setCustomValidity("");
  input.onkeydown = e => {
    if (!e.isComposing && ["Enter", ","].includes(e.key)) { e.preventDefault(); commit(); }
  };
  document.querySelector("#add-skill").onclick = () => { commit(); input.focus(); };
  picker.onchange = () => {
    if (!picker.value) return;
    input.value = [input.value, picker.value].filter(Boolean).join(", ");
    commit();
  };
  saved.form.addEventListener("submit", e => {
    if (!commit()) { e.preventDefault(); e.stopImmediatePropagation(); }
  });
  draw(splitSkills(saved.value));
}

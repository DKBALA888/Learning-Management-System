const API_URL = "https://8080-ffeebaabdbbfbbdafadabdcfaceddbbabeaeefcea.premiumproject.examly.io/api/courses";

export const fetchCourses = async () => {
 const res = await fetch(API_URL);
 return res.json();
};

export const addCourse = async (course) => {
 const res = await fetch(API_URL, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(course),
 });
 return res.json();
};

export const enrollInCourse = async (courseId, student) => {
 const res = await fetch(`${API_URL}/enrollments?courseId=${courseId}&student=${student}`, {
  method: "POST",
 });
 return res.json();
};

export const getQuiz = async (courseId) => {
 const res = await fetch(`${API_URL}/${courseId}/quiz`);
 return res.json();
};

export const submitQuiz = async (courseId, student, score) => {
 const res = await fetch(`${API_URL}/${courseId}/quiz?student=${student}&score=${score}`, {
  method: "POST",
 });
 return res.text();
};

export const updateProgress = async (courseId, student, progress) => {
 const res = await fetch(`${API_URL}/${courseId}/progress?student=${student}&progress=${progress}`, {
  method: "PUT",
 });
 return res.json();
};


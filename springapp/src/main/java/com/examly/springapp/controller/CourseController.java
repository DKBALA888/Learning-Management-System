package com.examly.springapp.controller;



import com.examly.springapp.model.CourseModule;

import com.examly.springapp.service.CourseModuleService;

import org.springframework.beans.factory.annotation.Autowired;

import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Set;

///////
@CrossOrigin(origins = "http://localhost:8081")
@RestController
@RequestMapping("/api/courses")

public class CourseController {



    @Autowired
    private CourseModuleService service;



    // ----- COURSE MANAGEMENT -----

    @PostMapping
    public CourseModule addCourse(@RequestBody CourseModule course) { return service.addCourse(course); }



    @GetMapping
    public List<CourseModule> getAllCourses() { return service.getAllCourses(); }



    @GetMapping("/{id}")

    public CourseModule getCourse(@PathVariable Long id) { return service.getCourseById(id); }



    @PutMapping("/{id}")

    public CourseModule updateCourse(@PathVariable Long id, @RequestBody CourseModule course) {

        return service.updateCourse(id, course);

    }



    @DeleteMapping("/{id}")

    public void deleteCourse(@PathVariable Long id) { service.deleteCourse(id); }



    // ----- ENROLLMENT MANAGEMENT -----

    @PostMapping("/enrollments")

    public CourseModule enrollStudent(@RequestParam Long courseId, @RequestParam String student) {

        return service.enrollStudent(courseId, student);

    }



    @PutMapping("/{id}/enroll")

    public CourseModule updateEnrollment(@PathVariable Long id, @RequestParam String student) {

        return service.enrollStudent(id, student);

    }



    @GetMapping("/enrollments/student/{studentId}")

    public List<String> getEnrollmentsByStudent(@PathVariable String studentId) {

        return service.getEnrollmentsByStudent(studentId);

    }



    @GetMapping("/enrollments/course/{courseId}")

    public Set<String> getEnrollmentsByCourse(@PathVariable Long courseId) {

        return service.getEnrollmentsByCourse(courseId);

    }



    // ----- QUIZ MANAGEMENT -----

    @GetMapping("/{id}/quiz")

    public List<String> getQuiz(@PathVariable Long id) { return service.getQuizQuestions(id); }



    @PostMapping("/{id}/quiz")

    public String submitQuiz(@PathVariable Long id, @RequestParam String student, @RequestParam Integer score) {

        service.submitQuizScore(id, student, score);

        return "Score submitted!";

    }



    // ----- PROGRESS MANAGEMENT -----

    @PutMapping("/{id}/progress")

    public CourseModule updateProgress(@PathVariable Long id, @RequestParam String student, @RequestParam Integer progress) {

        return service.updateProgress(id, student, progress);

    }



    // ----- ASSESSMENT MANAGEMENT -----

    @PostMapping("/assessments")

    public CourseModule addAssessment(@RequestParam Long courseId, @RequestParam String assessment) {

        return service.addAssessment(courseId, assessment);

    }



    @GetMapping("/assessments/course/{courseId}")

    public List<String> getAssessments(@PathVariable Long courseId) {

        return service.getAssessmentsByCourse(courseId);

    }



    // ----- SUBMISSION MANAGEMENT -----

    @PostMapping("/submissions")

    public CourseModule addSubmission(@RequestParam Long courseId, @RequestParam String submission) {

        return service.addSubmission(courseId, submission);

    }



    @GetMapping("/submissions/{courseId}")

    public List<String> getSubmissions(@PathVariable Long courseId) {

        return service.getSubmissionsByCourse(courseId);

    }

}


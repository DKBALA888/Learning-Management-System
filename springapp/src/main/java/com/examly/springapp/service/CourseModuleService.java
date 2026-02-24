package com.examly.springapp.service;



import com.examly.springapp.model.CourseModule;

import com.examly.springapp.repository.CourseModuleRepository;

import org.springframework.beans.factory.annotation.Autowired;

import org.springframework.stereotype.Service;

import java.util.*;



@Service
public class CourseModuleService {



    @Autowired
    private CourseModuleRepository repo;



    // ----- COURSE MANAGEMENT -----

    public CourseModule addCourse(CourseModule course) { return repo.save(course); }

    public List<CourseModule> getAllCourses() { return repo.findAll(); }

    public CourseModule getCourseById(Long id) {

        return repo.findById(id).orElseThrow(() -> new RuntimeException("Course not found"));

    }

    public CourseModule updateCourse(Long id, CourseModule updatedCourse) {

        CourseModule course = getCourseById(id);

        course.setTitle(updatedCourse.getTitle());

        course.setDescription(updatedCourse.getDescription());

        return repo.save(course);

    }

    public void deleteCourse(Long id) { repo.deleteById(id); }



    // ----- ENROLLMENT MANAGEMENT -----

    public CourseModule enrollStudent(Long courseId, String student) {

        CourseModule course = getCourseById(courseId);

        if (!course.getEnrolledStudents().contains(student)) {

            course.getEnrolledStudents().add(student);

        }

        return repo.save(course);

    }

    public List<String> getEnrollmentsByStudent(String student) {

        List<CourseModule> courses = repo.findAll();

        List<String> enrolledCourses = new ArrayList<>();

        for (CourseModule c : courses) {

            if (c.getEnrolledStudents().contains(student)) enrolledCourses.add(c.getTitle());

        }

        return enrolledCourses;

    }

    public Set<String> getEnrollmentsByCourse(Long courseId) {

        return getCourseById(courseId).getEnrolledStudents();

    }



    // ----- QUIZ MANAGEMENT -----

    public List<String> getQuizQuestions(Long courseId) { return getCourseById(courseId).getQuizQuestions(); }

    public CourseModule submitQuizScore(Long courseId, String student, Integer score) {

        CourseModule course = getCourseById(courseId);

        course.getScores().put(student, score);

        return repo.save(course);

    }



    // ----- PROGRESS MANAGEMENT -----

    public CourseModule updateProgress(Long courseId, String student, Integer progress) {

        CourseModule course = getCourseById(courseId);

        course.getProgress().put(student, progress);

        return repo.save(course);

    }



    // ----- ASSESSMENT MANAGEMENT -----

    public CourseModule addAssessment(Long courseId, String assessment) {

        CourseModule course = getCourseById(courseId);

        course.getAssessments().add(assessment);

        return repo.save(course);

    }

    public List<String> getAssessmentsByCourse(Long courseId) { return getCourseById(courseId).getAssessments(); }



    // ----- SUBMISSION MANAGEMENT -----

    public CourseModule addSubmission(Long courseId, String submission) {

        CourseModule course = getCourseById(courseId);

        course.getSubmissions().add(submission);

        return repo.save(course);

    }

    public List<String> getSubmissionsByCourse(Long courseId) { return getCourseById(courseId).getSubmissions(); }

}
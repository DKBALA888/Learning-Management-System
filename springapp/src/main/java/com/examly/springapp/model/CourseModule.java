package com.examly.springapp.model;



import jakarta.persistence.*;

import java.util.*;



@Entity

public class CourseModule {



    @Id

    @GeneratedValue(strategy = GenerationType.IDENTITY)

    private Long id;

    private String title;

    private String description;



    @ElementCollection
    private List<String> quizQuestions = new ArrayList<>();



    @ElementCollection
    private Set<String> enrolledStudents = new HashSet<>();



    @ElementCollection
    @MapKeyColumn(name = "student_name")

    @Column(name = "progress")

    private Map<String, Integer> progress = new HashMap<>();



    @ElementCollection
    @MapKeyColumn(name = "student_name")

    @Column(name = "score")

    private Map<String, Integer> scores = new HashMap<>();



    @ElementCollection
    private List<String> assessments = new ArrayList<>();



    @ElementCollection
    private List<String> submissions = new ArrayList<>();



    // Getters and setters

    public Long getId() { return id; }

    public void setId(Long id) { this.id = id; }

    public String getTitle() { return title; }

    public void setTitle(String title) { this.title = title; }

    public String getDescription() { return description; }

    public void setDescription(String description) { this.description = description; }

    public List<String> getQuizQuestions() { return quizQuestions; }

    public void setQuizQuestions(List<String> quizQuestions) { this.quizQuestions = quizQuestions; }

    public Set<String> getEnrolledStudents() { return enrolledStudents; }

    public void setEnrolledStudents(Set<String> enrolledStudents) { this.enrolledStudents = enrolledStudents; }

    public Map<String, Integer> getProgress() { return progress; }

    public void setProgress(Map<String, Integer> progress) { this.progress = progress; }

    public Map<String, Integer> getScores() { return scores; }

    public void setScores(Map<String, Integer> scores) { this.scores = scores; }

    public List<String> getAssessments() { return assessments; }

    public void setAssessments(List<String> assessments) { this.assessments = assessments; }

    public List<String> getSubmissions() { return submissions; }

    public void setSubmissions(List<String> submissions) { this.submissions = submissions; }

}


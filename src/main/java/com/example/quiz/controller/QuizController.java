
package com.example.quiz.controller;

import com.example.quiz.dto.AnswerCheckRequest;
import com.example.quiz.dto.QuestionDto;
import com.example.quiz.dto.SubmitRequest;
import com.example.quiz.model.Question;
import com.example.quiz.model.Result;
import com.example.quiz.service.QuizService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*")
public class QuizController {

    private final QuizService quizService;

    public QuizController(QuizService quizService) {
        this.quizService = quizService;
    }

    @GetMapping("/questions")
    public List<QuestionDto> getQuestions() {
        return quizService.getRandomQuestionsForClient();
    }

    @PostMapping("/questions")
    public Question addQuestion(@RequestBody Question question) {
        return quizService.addQuestion(question);
    }

    @PostMapping("/check-answer")
    public Map<String, Boolean> checkAnswer(
            @Valid @RequestBody AnswerCheckRequest request) {

        boolean correct = quizService.checkAnswer(
                request.getQuestionId(),
                request.getAnswer()
        );

        return Map.of("correct", correct);
    }

    @PostMapping("/submit")
    public Result submit(@RequestBody SubmitRequest request) {
        return quizService.submitAnswers(request);
    }
}

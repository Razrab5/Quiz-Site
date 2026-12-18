
package com.example.quiz.service;

import com.example.quiz.dto.QuestionDto;
import com.example.quiz.dto.SubmitRequest;
import com.example.quiz.model.Question;
import com.example.quiz.model.Result;
import com.example.quiz.repository.QuestionRepository;
import com.example.quiz.repository.ResultRepository;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

@Service
public class QuizService {

    private final QuestionRepository questionRepository;
    private final ResultRepository resultRepository;

    public QuizService(
            QuestionRepository questionRepository,
            ResultRepository resultRepository) {
        this.questionRepository = questionRepository;
        this.resultRepository = resultRepository;
    }

    public List<QuestionDto> getRandomQuestionsForClient() {
        List<Question> questions = new ArrayList<>(
                questionRepository.findAll()
        );

        Collections.shuffle(questions);

        int limit = Math.min(10, questions.size());
        List<QuestionDto> result = new ArrayList<>();

        for (int i = 0; i < limit; i++) {
            Question question = questions.get(i);

            QuestionDto dto = new QuestionDto();
            dto.setId(question.getId());
            dto.setText(question.getQuestionText());
            dto.setOptionA(question.getOptionA());
            dto.setOptionB(question.getOptionB());
            dto.setOptionC(question.getOptionC());
            dto.setOptionD(question.getOptionD());
            dto.setCategory(question.getCategory());
            dto.setDifficulty(question.getDifficulty());

            result.add(dto);
        }

        return result;
    }

    public Question addQuestion(Question question) {
        return questionRepository.save(question);
    }

    public boolean checkAnswer(Long questionId, String answer) {
        Question question = questionRepository.findById(questionId)
                .orElseThrow(() ->
                        new IllegalArgumentException("Вопрос не найден"));

        return question.getCorrectAnswer() != null
                && question.getCorrectAnswer().equalsIgnoreCase(
                        answer.trim()
                );
    }

    public Result submitAnswers(SubmitRequest request) {
        List<Long> ids = request.getQuestionIds();
        List<String> answers = request.getAnswers();

        if (ids == null || answers == null || ids.isEmpty()
                || ids.size() != answers.size()) {
            throw new IllegalArgumentException(
                    "Количество вопросов и ответов должно совпадать"
            );
        }

        if (request.getPlayerName() == null
                || request.getPlayerName().isBlank()) {
            throw new IllegalArgumentException(
                    "Укажите имя игрока"
            );
        }

        int score = 0;

        for (int i = 0; i < ids.size(); i++) {
            if (answers.get(i) != null
                    && checkAnswer(ids.get(i), answers.get(i))) {
                score++;
            }
        }

        Result result = new Result(
                request.getPlayerName(),
                score,
                ids.size()
        );

        return resultRepository.save(result);
    }
}

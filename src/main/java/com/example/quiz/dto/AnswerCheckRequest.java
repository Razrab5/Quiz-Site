
package com.example.quiz.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public class AnswerCheckRequest {

    @NotNull(message = "Не указан ID вопроса")
    private Long questionId;

    @NotBlank(message = "Не выбран ответ")
    private String answer;

    public AnswerCheckRequest() {
    }

    public Long getQuestionId() {
        return questionId;
    }

    public void setQuestionId(Long questionId) {
        this.questionId = questionId;
    }

    public String getAnswer() {
        return answer;
    }

    public void setAnswer(String answer) {
        this.answer = answer;
    }
}

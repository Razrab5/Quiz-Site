
package com.example.quiz.dto;

import java.util.List;

public class SubmitRequest {

    private String playerName;
    private List<Long> questionIds;
    private List<String> answers;

    public SubmitRequest() {
    }

    public SubmitRequest(String playerName,
                         List<Long> questionIds,
                         List<String> answers) {
        this.playerName = playerName;
        this.questionIds = questionIds;
        this.answers = answers;
    }

    public String getPlayerName() {
        return playerName;
    }

    public void setPlayerName(String playerName) {
        this.playerName = playerName;
    }

    public List<Long> getQuestionIds() {
        return questionIds;
    }

    public void setQuestionIds(List<Long> questionIds) {
        this.questionIds = questionIds;
    }

    public List<String> getAnswers() {
        return answers;
    }

    public void setAnswers(List<String> answers) {
        this.answers = answers;
    }
}



package com.example.quiz.dto;

import java.time.LocalDateTime;

public class LeaderboardEntry {

    private int rank;
    private String playerName;
    private int score;
    private int totalQuestions;
    private LocalDateTime createdAt;

    public LeaderboardEntry() {
    }

    public LeaderboardEntry(
            int rank,
            String playerName,
            int score,
            int totalQuestions,
            LocalDateTime createdAt) {

        this.rank = rank;
        this.playerName = playerName;
        this.score = score;
        this.totalQuestions = totalQuestions;
        this.createdAt = createdAt;
    }

    public int getRank() {
        return rank;
    }

    public void setRank(int rank) {
        this.rank = rank;
    }

    public String getPlayerName() {
        return playerName;
    }

    public void setPlayerName(String playerName) {
        this.playerName = playerName;
    }

    public int getScore() {
        return score;
    }

    public void setScore(int score) {
        this.score = score;
    }

    public int getTotalQuestions() {
        return totalQuestions;
    }

    public void setTotalQuestions(int totalQuestions) {
        this.totalQuestions = totalQuestions;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }
}


package com.example.quiz.service;

import com.example.quiz.dto.LeaderboardEntry;
import com.example.quiz.model.Result;
import com.example.quiz.repository.ResultRepository;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class ResultService {

    private final ResultRepository resultRepository;

    public ResultService(ResultRepository resultRepository) {
        this.resultRepository = resultRepository;
    }

    public List<Result> getAllResults() {
        return resultRepository.findAllByOrderByScoreDesc();
    }

    public List<Result> getTop10Results() {
        return resultRepository.findTop10ByOrderByScoreDesc();
    }

    public Result saveResult(Result result) {
        return resultRepository.save(result);
    }

    public List<LeaderboardEntry> getLeaderboard() {
        List<Result> results = getTop10Results();
        List<LeaderboardEntry> leaderboard = new ArrayList<>();

        for (int i = 0; i < results.size(); i++) {
            Result result = results.get(i);

            LeaderboardEntry entry = new LeaderboardEntry(
                    i + 1,
                    result.getPlayerName(),
                    result.getScore(),
                    result.getTotalQuestions(),
                    result.getCreatedAt()
            );

            leaderboard.add(entry);
        }

        return leaderboard;
    }
}


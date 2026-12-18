
package com.example.quiz.controller;

import com.example.quiz.dto.LeaderboardEntry;
import com.example.quiz.service.ResultService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*")
public class LeaderboardController {

    private final ResultService resultService;

    public LeaderboardController(ResultService resultService) {
        this.resultService = resultService;
    }

    @GetMapping("/leaderboard")
    public List<LeaderboardEntry> leaderboard() {
        return resultService.getLeaderboard();
    }
}

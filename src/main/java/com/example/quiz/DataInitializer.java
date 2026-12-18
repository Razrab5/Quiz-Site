
package com.example.quiz;

import com.example.quiz.model.Question;
import com.example.quiz.repository.QuestionRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class DataInitializer {

    @Bean
    public CommandLineRunner initializeQuestions(
            QuestionRepository questionRepository) {

        return args -> {

            if (questionRepository.count() > 0) {
                return;
            }

            questionRepository.save(new Question(
                    "Какая планета является самой большой в Солнечной системе?",
                    "Земля",
                    "Марс",
                    "Юпитер",
                    "Венера",
                    "C",
                    "Наука",
                    "Лёгкий"
            ));

            questionRepository.save(new Question(
                    "Сколько континентов на Земле?",
                    "5",
                    "6",
                    "7",
                    "8",
                    "C",
                    "География",
                    "Лёгкий"
            ));

            questionRepository.save(new Question(
                    "Кто написал роман «Война и мир»?",
                    "Фёдор Достоевский",
                    "Лев Толстой",
                    "Антон Чехов",
                    "Александр Пушкин",
                    "B",
                    "Литература",
                    "Лёгкий"
            ));

            questionRepository.save(new Question(
                    "Какой химический символ у золота?",
                    "Ag",
                    "Fe",
                    "Au",
                    "Cu",
                    "C",
                    "Наука",
                    "Средний"
            ));

            questionRepository.save(new Question(
                    "В каком году человек впервые высадился на Луну?",
                    "1965",
                    "1969",
                    "1972",
                    "1980",
                    "B",
                    "История",
                    "Средний"
            ));

            questionRepository.save(new Question(
                    "Какая страна имеет форму сапога?",
                    "Испания",
                    "Греция",
                    "Италия",
                    "Португалия",
                    "C",
                    "География",
                    "Лёгкий"
            ));

            questionRepository.save(new Question(
                    "Сколько будет 12 × 8?",
                    "86",
                    "92",
                    "96",
                    "108",
                    "C",
                    "Математика",
                    "Лёгкий"
            ));

            questionRepository.save(new Question(
                    "Как называется самая длинная река Африки?",
                    "Конго",
                    "Нил",
                    "Замбези",
                    "Нигер",
                    "B",
                    "География",
                    "Средний"
            ));

            questionRepository.save(new Question(
                    "Какой язык используется для стилизации веб-страниц?",
                    "HTML",
                    "Python",
                    "CSS",
                    "SQL",
                    "C",
                    "Программирование",
                    "Лёгкий"
            ));

            questionRepository.save(new Question(
                    "Как называется процесс превращения воды в пар?",
                    "Конденсация",
                    "Замерзание",
                    "Испарение",
                    "Плавление",
                    "C",
                    "Наука",
                    "Средний"
            ));

            System.out.println("Добавлено 10 стартовых вопросов!");
        };
    }
}

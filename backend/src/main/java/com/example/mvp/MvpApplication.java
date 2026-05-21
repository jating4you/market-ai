package com.example.mvp;

import com.example.mvp.model.Task;
import com.example.mvp.repository.TaskRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;

import java.time.LocalDateTime;
import java.util.Arrays;

@SpringBootApplication
public class MvpApplication {

    public static void main(String[] eloquenceArgs) {
        SpringApplication.run(MvpApplication.class, eloquenceArgs);
    }

    @Bean
    public CommandLineRunner demoData(TaskRepository repository) {
        return args -> {
            System.out.println("--- Pre-populating H2 Database with MVP Seed Tasks ---");
            
            Task t1 = new Task(null, "Explore Spring Boot API", 
                    "Review the generated Spring Boot endpoints, JPA entity relationships, and H2 database configurations.", 
                    true, LocalDateTime.now());
            
            Task t2 = new Task(null, "Examine premium React UI", 
                    "Inspect the responsive custom vanilla CSS design system, cards, glassmorphic layout, and transitions.", 
                    false, LocalDateTime.now());
            
            Task t3 = new Task(null, "Establish Full-Stack connection", 
                    "Boot both backend and frontend servers to verify dynamic CRUD communications with CORS support.", 
                    false, LocalDateTime.now());
            
            repository.saveAll(Arrays.asList(t1, t2, t3));
            
            System.out.println("Seed data loaded: " + repository.count() + " tasks created.");
        };
    }
}

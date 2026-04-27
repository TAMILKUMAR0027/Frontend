package org.expleo.TicketBookingJavaProject;

import org.expleo.TicketBookingJavaProject.config.DatabaseSetup;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class MovieTicketBookingApplication {

    public static void main(String[] args) {
        // Initialize database tables
        DatabaseSetup.initialize();
        
        SpringApplication.run(MovieTicketBookingApplication.class, args);
    }
}

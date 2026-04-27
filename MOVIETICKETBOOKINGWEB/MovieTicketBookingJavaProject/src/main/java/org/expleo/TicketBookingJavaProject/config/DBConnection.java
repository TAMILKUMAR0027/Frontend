package org.expleo.TicketBookingJavaProject.config;

import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.SQLException;

/**
 * DBConnection class handles database connection to MySQL using environment variables.
 * This follows security best practices by not hardcoding credentials in the source code.
 */
public class DBConnection {

    // Retrieve database credentials from environment variables
    private static final String URL = System.getenv("DB_URL");
    private static final String USER = System.getenv("DB_USER");
    private static final String PASSWORD = System.getenv("DB_PASSWORD");

    /**
     * getConnection - Gets database connection
     * 
     * @return Connection object
     * @throws SQLException if a database access error occurs or environment variables are missing
     */
    public static Connection getConnection() throws SQLException {
        // Validate environment variables
        validateConfig();

        try {
            // Load MySQL driver
            Class.forName("com.mysql.cj.jdbc.Driver");
        } catch (ClassNotFoundException e) {
            System.err.println("CRITICAL ERROR: MySQL JDBC Driver not found!");
            e.printStackTrace();
            throw new SQLException("MySQL Driver missing", e);
        }
        
        // Return connection
        return DriverManager.getConnection(URL, USER, PASSWORD);
    }

    /**
     * validateConfig - Checks if required environment variables are set
     */
    private static void validateConfig() throws SQLException {
        if (URL == null || URL.isEmpty()) {
            throw new SQLException("Database Error: Environment variable 'DB_URL' is not set.");
        }
        if (USER == null || USER.isEmpty()) {
            throw new SQLException("Database Error: Environment variable 'DB_USER' is not set.");
        }
        if (PASSWORD == null || PASSWORD.isEmpty()) {
            throw new SQLException("Database Error: Environment variable 'DB_PASSWORD' is not set.");
        }
    }
}


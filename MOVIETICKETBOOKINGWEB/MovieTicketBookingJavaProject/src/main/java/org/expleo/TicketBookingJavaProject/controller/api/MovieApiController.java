package org.expleo.TicketBookingJavaProject.controller.api;

import org.expleo.TicketBookingJavaProject.model.Movie;
import org.expleo.TicketBookingJavaProject.repository.impl.MovieRepositoryImpl;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/api/movies")
public class MovieApiController {

    private MovieRepositoryImpl movieDAO = new MovieRepositoryImpl();

    @GetMapping
    public List<Movie> getAllMovies() {
        return movieDAO.getAllMovies();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Movie> getMovieById(@PathVariable String id) {
        Movie movie = movieDAO.getMovieById(id);
        if (movie != null) {
            return ResponseEntity.ok(movie);
        }
        return ResponseEntity.notFound().build();
    }

    @GetMapping("/theatre/{theatreId}")
    public List<Movie> getMoviesByTheatre(@PathVariable int theatreId) {
        return movieDAO.getMoviesByTheatre(theatreId);
    }

    @PostMapping
    public ResponseEntity<?> addMovie(@RequestBody Movie movie) {
        movieDAO.addMovie(movie);
        return ResponseEntity.ok("Movie added successfully");
    }

    @PutMapping
    public ResponseEntity<?> updateMovie(@RequestBody Movie movie) {
        movieDAO.updateMovie(movie.getId(), movie);
        return ResponseEntity.ok("Movie updated successfully");
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteMovie(@PathVariable String id) {
        movieDAO.deleteMovie(id);
        return ResponseEntity.ok("Movie deleted successfully");
    }
}

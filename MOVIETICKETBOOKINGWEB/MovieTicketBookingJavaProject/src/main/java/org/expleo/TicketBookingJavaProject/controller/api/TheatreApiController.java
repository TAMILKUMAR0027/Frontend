package org.expleo.TicketBookingJavaProject.controller.api;

import org.expleo.TicketBookingJavaProject.model.Theatre;
import org.expleo.TicketBookingJavaProject.repository.impl.TheatreRepositoryImpl;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/api/theatres")
public class TheatreApiController {

    private TheatreRepositoryImpl theatreDAO = new TheatreRepositoryImpl();

    @GetMapping
    public List<Theatre> getAllTheatres() {
        return theatreDAO.getAllTheatres();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Theatre> getTheatreById(@PathVariable int id) {
        Theatre theatre = theatreDAO.getTheatreById(id);
        if (theatre != null) {
            return ResponseEntity.ok(theatre);
        }
        return ResponseEntity.notFound().build();
    }

    @PostMapping
    public ResponseEntity<?> addTheatre(@RequestBody Theatre theatre) {
        theatreDAO.addTheatre(theatre);
        return ResponseEntity.ok("Theatre added successfully");
    }

    @PutMapping
    public ResponseEntity<?> updateTheatre(@RequestBody Theatre theatre) {
        theatreDAO.updateTheatre(theatre.getId(), theatre);
        return ResponseEntity.ok("Theatre updated successfully");
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteTheatre(@PathVariable int id) {
        theatreDAO.deleteTheatre(id);
        return ResponseEntity.ok("Theatre deleted successfully");
    }
}

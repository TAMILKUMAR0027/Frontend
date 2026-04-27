package org.expleo.TicketBookingJavaProject.controller.api;

import org.expleo.TicketBookingJavaProject.model.Booking;
import org.expleo.TicketBookingJavaProject.repository.impl.BookingRepositoryImpl;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/api/bookings")
public class BookingApiController {

    private BookingRepositoryImpl bookingDAO = new BookingRepositoryImpl();

    @GetMapping("/user/{userId}")
    public List<Booking> getBookingsByUser(@PathVariable int userId) {
        return bookingDAO.getBookingsByUserId(userId);
    }

    @GetMapping("/theatre/{theatreId}")
    public List<Booking> getBookingsByTheatre(@PathVariable int theatreId) {
        return BookingRepositoryImpl.getBookingsByTheatreId(theatreId);
    }

    @PostMapping
    public ResponseEntity<?> createBooking(@RequestBody Booking booking) {
        if (booking.getBookingId() == null || booking.getBookingId().isEmpty()) {
            booking.setBookingId("BKG" + UUID.randomUUID().toString().substring(0, 8).toUpperCase());
        }
        booking.setStatus("CONFIRMED");
        bookingDAO.addBooking(booking);
        return ResponseEntity.ok(booking);
    }

    @PutMapping("/cancel/{bookingId}")
    public ResponseEntity<?> cancelBooking(@PathVariable String bookingId) {
        bookingDAO.cancelBooking(bookingId);
        return ResponseEntity.ok("Booking cancelled successfully");
    }
}

/*
 * Reconstructed by the team from the Milestone briefs, after the textbook's
 * Chapter 2 and Chapter 11 examples. This is the starting product we diagnose
 * and redesign; it is not our design.
 */
import java.time.Duration;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

public class FacilityCoordinator {

    private final List<Reservation> reservations = new ArrayList<>();

    public boolean reserve(String organiserId, String organiserType, String roomId,
                           LocalDateTime start, LocalDateTime end) {
        if (organiserId == null || organiserId.isBlank() || roomId == null || roomId.isBlank()) {
            System.out.println("Rejected: organiser and room are required.");
            return false;
        }
        if (!roomId.startsWith("SR-") && !roomId.startsWith("LAB-") && !roomId.startsWith("HALL-")) {
            System.out.println("Rejected: unknown room " + roomId + ".");
            return false;
        }
        if (start.isBefore(LocalDateTime.now())) {
            System.out.println("Rejected: start time is in the past.");
            return false;
        }
        int active = 0;
        for (Reservation r : reservations) {
            if (r.organiserId.equals(organiserId)) {
                active++;
            }
        }
        long minutes = Duration.between(start, end).toMinutes();
        if (organiserType.equals("STUDENT_CLUB")) {
            if (active >= 2) {
                System.out.println("Rejected: club already holds 2 reservations.");
                return false;
            }
            if (minutes > 180) {
                System.out.println("Rejected: clubs may book at most 3 hours.");
                return false;
            }
        } else if (organiserType.equals("ACADEMIC_DEPARTMENT")) {
            if (active >= 5) {
                System.out.println("Rejected: department already holds 5 reservations.");
                return false;
            }
            if (minutes > 480) {
                System.out.println("Rejected: departments may book at most 8 hours.");
                return false;
            }
        } else {
            System.out.println("Rejected: unknown organiser type " + organiserType + ".");
            return false;
        }
        for (Reservation r : reservations) {
            if (r.roomId.equals(roomId) && r.start.isBefore(end) && start.isBefore(r.end)) {
                System.out.println("Rejected: " + roomId + " is booked from " + r.start + " to " + r.end + ".");
                return false;
            }
        }
        Reservation created = new Reservation();
        created.id = "RES-" + (reservations.size() + 1);
        created.organiserId = organiserId;
        created.organiserType = organiserType;
        created.roomId = roomId;
        created.start = start;
        created.end = end;
        reservations.add(created);
        System.out.println("Confirmed: " + created.id + " for " + organiserId
                + " in " + roomId + " [" + start + ", " + end + ").");
        return true;
    }

    public List<Reservation> getReservations() {
        return reservations;
    }
}

class Reservation {
    public String id;
    public String organiserId;
    public String organiserType;
    public String roomId;
    public LocalDateTime start;
    public LocalDateTime end;
}

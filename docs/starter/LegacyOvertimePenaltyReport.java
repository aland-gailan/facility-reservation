/*
 * Reconstructed by the team from the Milestone briefs, after the textbook's
 * Chapter 2 and Chapter 11 examples. This is the starting product we diagnose
 * and redesign; it is not our design.
 */
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.temporal.ChronoUnit;
import java.util.List;

public class LegacyOvertimePenaltyReport {

    public static String build(List<OvertimeRow> rows) {
        String out = "OVERTIME PENALTY REPORT " + LocalDate.now() + "\n";
        out += String.format("%-8s %-10s %-6s %7s %9s", "ROOM", "ORGANISER", "TYPE", "MINUTES", "PENALTY") + "\n";
        double total = 0;
        int count = 0;
        for (int i = 0; i < rows.size(); i++) {
            OvertimeRow r = rows.get(i);
            long over;
            double penalty = 0;
            if (r.checkedOutAt != null) {
                over = ChronoUnit.MINUTES.between(r.bookedEnd, r.checkedOutAt);
                if (over <= 0) {
                    continue;
                }
                if (r.category.equals("CLUB")) {
                    if (over > 15) {
                        penalty = (over - 15) * 0.40;
                    }
                } else if (r.category.equals("DEPT")) {
                    if (over > 30) {
                        penalty = (over - 30) * 0.20;
                    }
                } else {
                    penalty = over * 1.00;
                }
            } else {
                over = ChronoUnit.MINUTES.between(r.bookedEnd, LocalDateTime.now());
                if (over <= 0) {
                    continue;
                }
                if (r.category.equals("CLUB")) {
                    if (over > 15) {
                        penalty = (over - 15) * 0.40;
                    }
                } else if (r.category.equals("DEPT")) {
                    if (over > 30) {
                        penalty = (over - 30) * 0.20;
                    }
                } else {
                    penalty = over * 1.00;
                }
            }
            out += String.format("%-8s %-10s %-6s %7d %9.2f", r.roomId, r.organiserId, r.category, over, penalty) + "\n";
            total += penalty;
            count++;
        }
        out += count + " overtime, total penalties " + String.format("%.2f", total) + "\n";
        return out;
    }
}

class OvertimeRow {
    public String roomId;
    public String organiserId;
    public String category;
    public LocalDateTime bookedEnd;
    public LocalDateTime checkedOutAt;
}

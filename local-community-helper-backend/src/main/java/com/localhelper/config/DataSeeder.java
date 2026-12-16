package com.localhelper.config;

import com.localhelper.model.*;
import com.localhelper.repo.*;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

/** Inserts demo accounts + listings on first run (when the DB is empty). All passwords: password123 */
@Component
public class DataSeeder implements CommandLineRunner {
    private final UserRepository users;
    private final ServiceRepository services;
    private final PasswordEncoder encoder;

    public DataSeeder(UserRepository users, ServiceRepository services, PasswordEncoder encoder) {
        this.users = users; this.services = services; this.encoder = encoder;
    }

    @Override
    public void run(String... args) {
        if (users.count() > 0) return;
        user("Demo Resident", "user@demo.com", Role.USER);
        vendor("Ramesh Sharma", "ramesh@demo.com", "PLUMBER", "Leak repair and bathroom fitting", "Vijay Nagar", 400, 4.8, 32);
        vendor("Amit Verma", "amit@demo.com", "ELECTRICIAN", "Wiring, fans, inverter and switchboard fixes", "Palasia", 500, 4.6, 21);
        vendor("Sunita Patil", "sunita@demo.com", "COOK", "Home-style daily cooking and party meals", "Rajwada", 700, 4.9, 45);
        vendor("Mohan Lal", "mohan@demo.com", "CARPENTER", "Furniture repair, door and cupboard work", "Bhawarkua", 600, 4.5, 18);
        vendor("Kavita Joshi", "kavita@demo.com", "CLEANER", "Deep home cleaning and kitchen cleaning", "Vijay Nagar", 450, 4.7, 27);
        vendor("Rakesh Yadav", "rakesh@demo.com", "PLUMBER", "Tap, pipe and tank plumbing work", "Palasia", 350, 4.3, 12);
    }

    private User user(String name, String email, Role role) {
        User u = new User();
        u.name = name; u.email = email; u.role = role; u.password = encoder.encode("password123");
        return users.save(u);
    }

    private void vendor(String name, String email, String cat, String desc, String loc, double price, double rating, int count) {
        User v = user(name, email, Role.VENDOR);
        HelperService s = new HelperService();
        s.vendor = v; s.category = cat; s.description = desc; s.location = loc; s.price = price;
        s.rating = rating; s.reviewCount = count;
        s.title = name + " - " + cat.charAt(0) + cat.substring(1).toLowerCase();
        services.save(s);
    }
}

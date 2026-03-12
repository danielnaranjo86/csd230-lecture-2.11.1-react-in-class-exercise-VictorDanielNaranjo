package csd230.seeder;

import csd230.entities.*;
import csd230.repositories.BookRepository;
import csd230.repositories.MagazineRepository;
import csd230.repositories.GuitarRepository;
import csd230.repositories.DrumKitRepository;
import net.datafaker.Faker;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.time.LocalDateTime;
import java.time.ZoneId;
import java.util.concurrent.TimeUnit;

@Component
public class DataSeeder implements CommandLineRunner {

    private final BookRepository bookRepository;
    private final MagazineRepository magazineRepository;
    private final GuitarRepository guitarRepository;
    private final DrumKitRepository drumKitRepository;
    private final Faker faker;

    public DataSeeder(
            BookRepository bookRepository,
            MagazineRepository magazineRepository,
            GuitarRepository guitarRepository,
            DrumKitRepository drumKitRepository
    ) {
        this.bookRepository = bookRepository;
        this.magazineRepository = magazineRepository;
        this.guitarRepository = guitarRepository;
        this.drumKitRepository = drumKitRepository;
        this.faker = new Faker();
    }

    @Override
    public void run(String... args) throws Exception {
        if (bookRepository.count() == 0) {
            seedBooks();
        }
        if (magazineRepository.count() == 0) {
            seedMagazines();
        }
        if (guitarRepository.count() == 0) {
            seedGuitars();
        }
        if (drumKitRepository.count() == 0) {
            seedDrumKits();
        }
    }

    private void seedBooks() {
        System.out.println("Seeding Books.");
        for (int i = 0; i < 10; i++) {
            BookEntity book = new BookEntity(
                    faker.book().title(),
                    faker.number().randomDouble(2, 10, 100),
                    faker.number().numberBetween(1, 50),
                    faker.book().author()
            );
            bookRepository.save(book);
        }
    }

    private void seedMagazines() {
        System.out.println("Seeding Magazines.");
        for (int i = 0; i < 5; i++) {
            LocalDateTime issueDate = faker.date().past(365, TimeUnit.DAYS)
                    .toInstant().atZone(ZoneId.systemDefault()).toLocalDateTime();

            MagazineEntity mag = new MagazineEntity(
                    faker.book().publisher() + " Weekly",
                    faker.number().randomDouble(2, 5, 20),
                    faker.number().numberBetween(10, 100),
                    faker.number().numberBetween(100, 500),
                    issueDate
            );
            magazineRepository.save(mag);
        }
    }

    private void seedGuitars() {
        System.out.println("Seeding Guitars.");
        String[] brands = {"Fender", "Gibson", "Ibanez", "Yamaha", "PRS"};

        for (int i = 0; i < 6; i++) {
            GuitarEntity guitar = new GuitarEntity(
                    faker.music().instrument(),
                    faker.number().randomDouble(2, 200, 2500),
                    faker.number().numberBetween(1, 15),
                    brands[faker.number().numberBetween(0, brands.length)]
            );
            guitarRepository.save(guitar);
        }
    }

    private void seedDrumKits() {
        System.out.println("Seeding Drum Kits.");
        String[] brands = {"Pearl", "Tama", "Yamaha", "Ludwig", "Mapex"};

        for (int i = 0; i < 5; i++) {
            DrumKitEntity drumKit = new DrumKitEntity(
                    faker.options().option("Stage Custom", "Imperialstar", "Export", "Superstar", "Breakbeats"),
                    faker.number().randomDouble(2, 300, 3000),
                    faker.number().numberBetween(1, 10),
                    brands[faker.number().numberBetween(0, brands.length)]
            );
            drumKitRepository.save(drumKit);
        }
    }
}
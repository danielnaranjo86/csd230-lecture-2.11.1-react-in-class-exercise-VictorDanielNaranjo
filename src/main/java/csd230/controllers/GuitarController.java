package csd230.controllers;

import csd230.entities.GuitarEntity;
import csd230.repositories.GuitarRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/guitars")
@CrossOrigin(origins = "http://localhost:5173")
public class GuitarController {

    private final GuitarRepository guitarRepository;

    public GuitarController(GuitarRepository guitarRepository) {
        this.guitarRepository = guitarRepository;
    }

    @GetMapping
    public List<GuitarEntity> getAllGuitars() {
        return guitarRepository.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<GuitarEntity> getGuitarById(@PathVariable Long id) {
        return guitarRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public GuitarEntity createGuitar(@RequestBody GuitarEntity guitar) {
        return guitarRepository.save(guitar);
    }

    @PutMapping("/{id}")
    public ResponseEntity<GuitarEntity> updateGuitar(@PathVariable Long id, @RequestBody GuitarEntity guitarDetails) {
        return guitarRepository.findById(id).map(guitar -> {
            guitar.setTitle(guitarDetails.getTitle());
            guitar.setBrand(guitarDetails.getBrand());
            guitar.setPrice(guitarDetails.getPrice());
            guitar.setCopies(guitarDetails.getCopies());
            return ResponseEntity.ok(guitarRepository.save(guitar));
        }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteGuitar(@PathVariable Long id) {
        if (guitarRepository.existsById(id)) {
            guitarRepository.deleteById(id);
            return ResponseEntity.ok().build();
        }
        return ResponseEntity.notFound().build();
    }
}
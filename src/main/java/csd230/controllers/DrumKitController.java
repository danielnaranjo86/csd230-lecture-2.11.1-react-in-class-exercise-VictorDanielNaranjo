package csd230.controllers;

import csd230.entities.DrumKitEntity;
import csd230.repositories.DrumKitRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/drumkits")
@CrossOrigin(origins = "http://localhost:5173")
public class DrumKitController {

    private final DrumKitRepository drumKitRepository;

    public DrumKitController(DrumKitRepository drumKitRepository) {
        this.drumKitRepository = drumKitRepository;
    }

    @GetMapping
    public List<DrumKitEntity> getAllDrumKits() {
        return drumKitRepository.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<DrumKitEntity> getDrumKitById(@PathVariable Long id) {
        return drumKitRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public DrumKitEntity createDrumKit(@RequestBody DrumKitEntity drumKit) {
        return drumKitRepository.save(drumKit);
    }

    @PutMapping("/{id}")
    public ResponseEntity<DrumKitEntity> updateDrumKit(@PathVariable Long id, @RequestBody DrumKitEntity drumKitDetails) {
        return drumKitRepository.findById(id).map(drumKit -> {
            drumKit.setTitle(drumKitDetails.getTitle());
            drumKit.setBrand(drumKitDetails.getBrand());
            drumKit.setPrice(drumKitDetails.getPrice());
            drumKit.setCopies(drumKitDetails.getCopies());
            return ResponseEntity.ok(drumKitRepository.save(drumKit));
        }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteDrumKit(@PathVariable Long id) {
        if (drumKitRepository.existsById(id)) {
            drumKitRepository.deleteById(id);
            return ResponseEntity.ok().build();
        }
        return ResponseEntity.notFound().build();
    }
}
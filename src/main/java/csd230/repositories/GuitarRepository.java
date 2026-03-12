package csd230.repositories;

import csd230.entities.GuitarEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface GuitarRepository extends JpaRepository<GuitarEntity, Long> {
}
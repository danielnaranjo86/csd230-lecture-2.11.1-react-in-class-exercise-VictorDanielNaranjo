package csd230.entities;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.DiscriminatorValue;
import jakarta.persistence.Entity;

@Entity
@DiscriminatorValue("GUITAR")
public class GuitarEntity extends PublicationEntity {

    private String brand;

    public GuitarEntity() {}

    @JsonIgnore
    public GuitarEntity(String t, double p, int c, String b) {
        super(t, p, c);
        this.brand = b;
    }

    public String getBrand() {
        return brand;
    }

    public void setBrand(String b) {
        this.brand = b;
    }

    @Override
    public String toString() {
        return "Guitar{brand='" + brand + "', " + super.toString() + "}";
    }
}
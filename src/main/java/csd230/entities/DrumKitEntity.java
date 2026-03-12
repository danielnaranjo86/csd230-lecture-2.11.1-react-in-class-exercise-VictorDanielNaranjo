package csd230.entities;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.DiscriminatorValue;
import jakarta.persistence.Entity;

@Entity
@DiscriminatorValue("DRUMKIT")
public class DrumKitEntity extends PublicationEntity {

    private String brand;

    public DrumKitEntity() {}

    @JsonIgnore
    public DrumKitEntity(String t, double p, int c, String b) {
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
        return "DrumKit{brand='" + brand + "', " + super.toString() + "}";
    }
}
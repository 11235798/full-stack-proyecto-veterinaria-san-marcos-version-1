package cl.duoc.tienda.ms_clinica.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import lombok.*;

@Entity
@Table(name = "mascotas")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Mascota {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank
    private String nombre;

    @NotBlank
    private String especie; // Perro, Gato, Conejo, Ave

    private String raza;
    private Integer edadMeses;
    private Double pesoKg;

    @Column(nullable = false)
    private Long duenoId;
}
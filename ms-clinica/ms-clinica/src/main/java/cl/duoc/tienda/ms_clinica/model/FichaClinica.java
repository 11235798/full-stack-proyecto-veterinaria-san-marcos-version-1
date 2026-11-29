package cl.duoc.tienda.ms_clinica.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import lombok.*;
import java.time.LocalDate;

@Entity
@Table(name = "fichas_clinicas")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class FichaClinica {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "mascota_id", nullable = false)
    private Mascota mascota;

    private LocalDate fechaAtencion;

    @NotBlank
    private String diagnostico;

    private String tratamientoMedicamentos;
    private String vacunaAplicada;
    private LocalDate fechaProximaVacuna;
    private String veterinarioNombre;
}
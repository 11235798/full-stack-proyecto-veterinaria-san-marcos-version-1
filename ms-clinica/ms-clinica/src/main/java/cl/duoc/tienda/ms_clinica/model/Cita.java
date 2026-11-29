package cl.duoc.tienda.ms_clinica.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "citas")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Cita {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "mascota_id", nullable = false)
    private Mascota mascota;

    @Column(nullable = false)
    private Long duenoId;

    @NotBlank
    private String servicioSolicitado; // Consulta general, Vacunación, Cirugía menor, Desparasitación, Control de peso

    private LocalDateTime fechaHoraSolicitada;
    private LocalDateTime fechaHoraConfirmada;
    private String motivo;

    @Column(nullable = false)
    private String estado = "SOLICITADA"; // SOLICITADA, CONFIRMADA, REAGENDADA, COMPLETADA, CANCELADA

    private String observacionesRecepcion;
}
package cl.duoc.tienda.ms_clinica.controller;

import cl.duoc.tienda.ms_clinica.model.Cita;
import cl.duoc.tienda.ms_clinica.repository.CitaRepository;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/v1/citas")
@RequiredArgsConstructor
public class CitaController {

    private final CitaRepository citaRepository;

    @GetMapping
    public List<Cita> listarTodas() {
        return citaRepository.findAll();
    }

    @GetMapping("/dueno/{duenoId}")
    public List<Cita> listarPorDueno(@PathVariable Long duenoId) {
        return citaRepository.findByDuenoId(duenoId);
    }

    @PostMapping
    public ResponseEntity<Cita> solicitarCita(@Valid @RequestBody Cita cita) {
        cita.setEstado("SOLICITADA");
        return ResponseEntity.ok(citaRepository.save(cita));
    }

    @PutMapping("/{id}/estado")
    public ResponseEntity<Cita> actualizarEstado(@PathVariable Long id, @RequestBody Cita cambio) {
        return citaRepository.findById(id).map(c -> {
            c.setEstado(cambio.getEstado()); // CONFIRMADA, REAGENDADA, COMPLETADA, CANCELADA
            c.setFechaHoraConfirmada(cambio.getFechaHoraConfirmada());
            c.setObservacionesRecepcion(cambio.getObservacionesRecepcion());
            return ResponseEntity.ok(citaRepository.save(c));
        }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminar(@PathVariable Long id) {
        citaRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
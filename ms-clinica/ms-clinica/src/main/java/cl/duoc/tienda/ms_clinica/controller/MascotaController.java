package cl.duoc.tienda.ms_clinica.controller;

import cl.duoc.tienda.ms_clinica.model.Mascota;
import cl.duoc.tienda.ms_clinica.repository.MascotaRepository;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/v1/mascotas")
@RequiredArgsConstructor
public class MascotaController {

    private final MascotaRepository mascotaRepository;

    @GetMapping
    public List<Mascota> listarTodas() {
        return mascotaRepository.findAll();
    }

    @GetMapping("/dueno/{duenoId}")
    public List<Mascota> listarPorDueno(@PathVariable Long duenoId) {
        return mascotaRepository.findByDuenoId(duenoId);
    }

    @PostMapping
    public ResponseEntity<Mascota> crear(@Valid @RequestBody Mascota mascota) {
        return ResponseEntity.ok(mascotaRepository.save(mascota));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Mascota> actualizar(@PathVariable Long id, @Valid @RequestBody Mascota datos) {
        return mascotaRepository.findById(id).map(m -> {
            m.setNombre(datos.getNombre());
            m.setEspecie(datos.getEspecie());
            m.setRaza(datos.getRaza());
            m.setEdadMeses(datos.getEdadMeses());
            m.setPesoKg(datos.getPesoKg());
            return ResponseEntity.ok(mascotaRepository.save(m));
        }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminar(@PathVariable Long id) {
        mascotaRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
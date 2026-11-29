package cl.duoc.tienda.ms_clinica.controller;

import cl.duoc.tienda.ms_clinica.model.FichaClinica;
import cl.duoc.tienda.ms_clinica.repository.FichaClinicaRepository;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/v1/fichas")
@RequiredArgsConstructor
public class FichaClinicaController {

    private final FichaClinicaRepository fichaRepository;

    @GetMapping("/mascota/{mascotaId}")
    public List<FichaClinica> historialPorMascota(@PathVariable Long mascotaId) {
        return fichaRepository.findByMascotaId(mascotaId);
    }

    @PostMapping
    public ResponseEntity<FichaClinica> crear(@Valid @RequestBody FichaClinica ficha) {
        return ResponseEntity.ok(fichaRepository.save(ficha));
    }

    @PutMapping("/{id}")
    public ResponseEntity<FichaClinica> actualizar(@PathVariable Long id, @Valid @RequestBody FichaClinica datos) {
        return fichaRepository.findById(id).map(f -> {
            f.setDiagnostico(datos.getDiagnostico());
            f.setTratamientoMedicamentos(datos.getTratamientoMedicamentos());
            f.setVacunaAplicada(datos.getVacunaAplicada());
            f.setFechaProximaVacuna(datos.getFechaProximaVacuna());
            f.setVeterinarioNombre(datos.getVeterinarioNombre());
            return ResponseEntity.ok(fichaRepository.save(f));
        }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminar(@PathVariable Long id) {
        fichaRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
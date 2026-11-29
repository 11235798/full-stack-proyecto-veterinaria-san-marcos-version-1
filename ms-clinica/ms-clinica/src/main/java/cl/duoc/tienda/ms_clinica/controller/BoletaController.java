package cl.duoc.tienda.ms_clinica.controller;

import cl.duoc.tienda.ms_clinica.model.Boleta;
import cl.duoc.tienda.ms_clinica.model.DetalleBoleta;
import cl.duoc.tienda.ms_clinica.repository.BoletaRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/api/v1/boletas")
@RequiredArgsConstructor
public class BoletaController {

    private final BoletaRepository boletaRepository;

    @GetMapping
    public ResponseEntity<List<Boleta>> listar() {
        return ResponseEntity.ok(boletaRepository.findAll());
    }

    @GetMapping("/usuario/{usuarioId}")
    public ResponseEntity<List<Boleta>> listarPorUsuario(@PathVariable Long usuarioId) {
        return ResponseEntity.ok(boletaRepository.findByUsuarioId(usuarioId));
    }

    @GetMapping("/{id}")
    public ResponseEntity<Boleta> obtenerPorId(@PathVariable Long id) {
        return boletaRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<Boleta> crear(@RequestBody Boleta boleta) {
        if (boleta.getFechaEmision() == null) {
            boleta.setFechaEmision(LocalDateTime.now());
        }
        if (boleta.getEstado() == null || boleta.getEstado().isBlank()) {
            boleta.setEstado("PAGADA");
        }

        int totalCalculado = 0;
        if (boleta.getDetalles() != null) {
            for (DetalleBoleta detalle : boleta.getDetalles()) {
                detalle.setBoleta(boleta);
                int subtotal = detalle.getCantidad() * detalle.getPrecioUnitario();
                detalle.setSubtotal(subtotal);
                totalCalculado += subtotal;
            }
        }
        if (boleta.getTotal() == null || boleta.getTotal() == 0) {
            boleta.setTotal(totalCalculado);
        }

        return ResponseEntity.status(HttpStatus.CREATED).body(boletaRepository.save(boleta));
    }

    @PutMapping("/{id}/anular")
    public ResponseEntity<Boleta> anular(@PathVariable Long id) {
        return boletaRepository.findById(id)
                .map(b -> {
                    b.setEstado("ANULADA");
                    return ResponseEntity.ok(boletaRepository.save(b));
                })
                .orElse(ResponseEntity.notFound().build());
    }
}
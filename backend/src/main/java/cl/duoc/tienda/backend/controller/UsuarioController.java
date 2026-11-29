package cl.duoc.tienda.backend.controller;

import cl.duoc.tienda.backend.model.Rol;
import cl.duoc.tienda.backend.model.Usuario;
import cl.duoc.tienda.backend.repository.UsuarioRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/v1/usuarios")
@RequiredArgsConstructor
public class UsuarioController {

    private final UsuarioRepository usuarioRepository;

    // DTO interno para devolver datos sin exponer la contraseña
    public record UsuarioDTO(
            Long id,
            String nombre,
            String apellido,
            String email,
            String telefono,
            Rol rol,
            Boolean activo
    ) {
        public static UsuarioDTO from(Usuario u) {
            return new UsuarioDTO(
                    u.getId(),
                    u.getNombre(),
                    u.getApellido(),
                    u.getEmail(),
                    u.getTelefono(),
                    u.getRol(),
                    u.getActivo()
            );
        }
    }

    @GetMapping
    public List<UsuarioDTO> listarTodos() {
        return usuarioRepository.findAll()
                .stream()
                .map(UsuarioDTO::from)
                .toList();
    }

    @PutMapping("/{id}/estado")
    public ResponseEntity<?> cambiarEstado(@PathVariable Long id, @RequestBody Map<String, Boolean> body) {
        return usuarioRepository.findById(id).map(u -> {
            Boolean nuevoEstado = body.get("activo");
            u.setActivo(nuevoEstado != null ? nuevoEstado : !Boolean.TRUE.equals(u.getActivo()));
            Usuario guardado = usuarioRepository.save(u);
            return ResponseEntity.ok(UsuarioDTO.from(guardado));
        }).orElse(ResponseEntity.notFound().build());
    }

    @PutMapping("/{id}/rol")
    public ResponseEntity<?> cambiarRol(@PathVariable Long id, @RequestBody Map<String, String> body) {
        return usuarioRepository.findById(id).map(u -> {
            u.setRol(Rol.valueOf(body.get("rol")));
            Usuario guardado = usuarioRepository.save(u);
            return ResponseEntity.ok(UsuarioDTO.from(guardado));
        }).orElse(ResponseEntity.notFound().build());
    }
}
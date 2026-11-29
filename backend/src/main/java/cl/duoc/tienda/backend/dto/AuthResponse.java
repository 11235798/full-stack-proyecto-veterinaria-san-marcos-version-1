package cl.duoc.tienda.backend.dto;

import cl.duoc.tienda.backend.model.Rol;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;

@Data
@Builder
@AllArgsConstructor
public class AuthResponse {
    private String token;
    private Long id;
    private String nombre;
    private String email;
    private Rol rol;
}
package cl.duoc.tienda.backend;
import cl.duoc.tienda.backend.service.AuthService;
import cl.duoc.tienda.backend.dto.AuthResponse;
import cl.duoc.tienda.backend.dto.LoginRequest;
import cl.duoc.tienda.backend.model.Rol;
import cl.duoc.tienda.backend.model.Usuario;
import cl.duoc.tienda.backend.repository.UsuarioRepository;
import cl.duoc.tienda.backend.security.JwtUtil;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class AuthServiceTest {

    @Mock
    private UsuarioRepository usuarioRepository;

    @Mock
    private PasswordEncoder passwordEncoder;

    @Mock
    private JwtUtil jwtUtil;
    @InjectMocks
    private AuthService authService;

    @Test
    void loginExitosoDebeRetornarTokenYDatosDelUsuario() {
        // 1. Preparar datos de prueba
        Usuario usuario = new Usuario();
        usuario.setId(1L);
        usuario.setNombre("Admin");
        usuario.setEmail("admin@sanmarcos.cl");
        usuario.setPassword("passwordEncriptada");
        usuario.setRol(Rol.ADMINISTRADOR);
        usuario.setActivo(true);

        LoginRequest request = new LoginRequest();
        request.setEmail("admin@sanmarcos.cl");
        request.setPassword("Password123!");

        when(usuarioRepository.findByEmail("admin@sanmarcos.cl")).thenReturn(Optional.of(usuario));
        when(passwordEncoder.matches("Password123!", "passwordEncriptada")).thenReturn(true);
        // Ejemplo si recibe email y rol:
       when(jwtUtil.generarToken(usuario)).thenReturn("token-jwt-simulado");
         // 2. Ejecutar
        AuthResponse response = authService.login(request);
        
      

        // 3. Verificar
        assertNotNull(response);
        assertEquals("token-jwt-simulado", response.getToken());
        assertEquals("admin@sanmarcos.cl", response.getEmail());
        assertEquals(Rol.ADMINISTRADOR, response.getRol());
    }

    @Test
    void loginConUsuarioDesactivadoDebeLanzarExcepcion() {
        Usuario usuarioInactivo = new Usuario();
        usuarioInactivo.setEmail("bloqueado@sanmarcos.cl");
        usuarioInactivo.setPassword("passwordEncriptada");
        usuarioInactivo.setActivo(false);

        LoginRequest request = new LoginRequest();
        request.setEmail("bloqueado@sanmarcos.cl");
        request.setPassword("Password123!");

        when(usuarioRepository.findByEmail("bloqueado@sanmarcos.cl")).thenReturn(Optional.of(usuarioInactivo));

        RuntimeException ex = assertThrows(RuntimeException.class, () -> authService.login(request));
        assertTrue(ex.getMessage().toLowerCase().contains("desactivado"));
    }
}
package cl.duoc.tienda.ms_clinica;

import cl.duoc.tienda.ms_clinica.controller.CitaController;
import cl.duoc.tienda.ms_clinica.model.Cita;
import cl.duoc.tienda.ms_clinica.repository.CitaRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;

import java.util.List;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class CitaControllerTest {

    @Mock
    private CitaRepository citaRepository;

    @InjectMocks
    private CitaController citaController;

    @Test
    void solicitarCitaDebeAsignarEstadoSolicitadaYGuardar() {
        // 1. Preparar
        Cita nuevaCita = new Cita();
        nuevaCita.setDuenoId(5L);
        nuevaCita.setServicioSolicitado("Vacunación");

        when(citaRepository.save(any(Cita.class))).thenAnswer(invocation -> invocation.getArgument(0));

        // 2. Ejecutar
        ResponseEntity<Cita> respuesta = citaController.solicitarCita(nuevaCita);

        // 3. Verificar
        assertEquals(HttpStatus.OK, respuesta.getStatusCode());
        assertNotNull(respuesta.getBody());
        assertEquals("SOLICITADA", respuesta.getBody().getEstado());
        verify(citaRepository, times(1)).save(nuevaCita);
    }

    @Test
    void listarPorDuenoDebeRetornarSoloCitasDelDueno() {
        Cita c1 = new Cita();
        c1.setId(1L);
        c1.setDuenoId(10L);

        when(citaRepository.findByDuenoId(10L)).thenReturn(List.of(c1));

        List<Cita> resultado = citaController.listarPorDueno(10L);

        assertEquals(1, resultado.size());
        assertEquals(10L, resultado.get(0).getDuenoId());
    }
}
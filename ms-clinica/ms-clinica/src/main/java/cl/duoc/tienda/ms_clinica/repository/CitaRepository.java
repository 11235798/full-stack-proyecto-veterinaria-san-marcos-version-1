package cl.duoc.tienda.ms_clinica.repository;

import cl.duoc.tienda.ms_clinica.model.Cita;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface CitaRepository extends JpaRepository<Cita, Long> {
    List<Cita> findByDuenoId(Long duenoId);
    List<Cita> findByEstado(String estado);
}
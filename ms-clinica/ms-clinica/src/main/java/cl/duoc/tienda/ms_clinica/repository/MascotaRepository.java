package cl.duoc.tienda.ms_clinica.repository;

import cl.duoc.tienda.ms_clinica.model.Mascota;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface MascotaRepository extends JpaRepository<Mascota, Long> {
    List<Mascota> findByDuenoId(Long duenoId);
}
package cl.duoc.tienda.ms_clinica.repository;

import cl.duoc.tienda.ms_clinica.model.FichaClinica;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface FichaClinicaRepository extends JpaRepository<FichaClinica, Long> {
    List<FichaClinica> findByMascotaId(Long mascotaId);
}
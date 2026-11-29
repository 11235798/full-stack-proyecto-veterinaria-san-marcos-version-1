package cl.duoc.tienda.ms_clinica.repository;

import cl.duoc.tienda.ms_clinica.model.Boleta;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface BoletaRepository extends JpaRepository<Boleta, Long> {
    List<Boleta> findByUsuarioId(Long usuarioId);
}
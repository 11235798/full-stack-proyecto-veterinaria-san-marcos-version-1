package cl.duoc.tienda.ms_clinica.repository;

import cl.duoc.tienda.ms_clinica.model.Producto;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ProductoRepository extends JpaRepository<Producto, Long> {
    List<Producto> findByCategoriaId(Long categoriaId);
}
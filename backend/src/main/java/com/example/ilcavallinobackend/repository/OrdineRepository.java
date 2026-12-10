package com.example.ilcavallinobackend.repository;

import com.example.ilcavallinobackend.model.entity.Ordine;
import com.example.ilcavallinobackend.model.entity.Utente;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;


import java.time.LocalDate;
import java.util.List;
@Repository
public interface OrdineRepository extends JpaRepository<Ordine,Long> {
    List<Ordine> findByUtente(Utente utente);
    List<Ordine> findByData(LocalDate data);
}

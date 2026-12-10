package com.example.ilcavallinobackend.repository;

import com.example.ilcavallinobackend.model.entity.Allergene;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface AllergeneRepository extends JpaRepository<Allergene, Long> {

}

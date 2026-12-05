package com.example.ilcavallinobackend.model.entity;


import jakarta.persistence.*;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name="ingredienti")
public class Ingrediente {

    @Id
    @GeneratedValue
    private long id;
    @Column(nullable = false)
    private String nome;
    @ManyToMany
    private List<Allergene> allergeni = new ArrayList<>();


    public Ingrediente(String nome, List<Allergene> allergeni, int id) {
        this.nome = nome;
        this.allergeni= new ArrayList<>(allergeni);
        this.id=id;
    }
    public Ingrediente() {
    }

    public String getNome() {
           return nome;
    }
    public List<Allergene> getAllergeni() {
        return new ArrayList<>(allergeni);
    }
    public long getId(){
        return id;
    }
    public void setId(long id) {
        this.id = id;
    }
    public void setNome(String nome) {
        this.nome = nome;
    }
    public void setAllergeni(List<Allergene> allergeni) {
        if(allergeni != null) {
            this.allergeni = allergeni;
        }
        else {
            this.allergeni = new ArrayList<>();
        }
    }
}


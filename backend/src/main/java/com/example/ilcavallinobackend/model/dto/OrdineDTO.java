package com.example.ilcavallinobackend.model.dto;

import java.time.LocalDate;
public class OrdineDTO {

    private Long id;
    private String username;
    private LocalDate data;
    private CarrelloDTO carrelloDTO;
    private double totale;

    public OrdineDTO(){

    }

    public OrdineDTO(long id, String username, LocalDate data, CarrelloDTO carrelloDTO){
        this.id=id;
        this.username=username;
        this.data=data;
        this.carrelloDTO=carrelloDTO;
    }

    public long getId() {
        return id;
    }

    public void setId(long id) {
        this.id = id;
    }

    public String getUsername(){
        return username;
    }

    public void setUsername(String username){
        this.username=username;
    }

    public LocalDate getData() {
        return data;
    }

    public double getTotale(){
        return totale;
    }

    public void setTotale(double totale){
        this.totale=totale;
    }

    public void setData(LocalDate data) {
        this.data = data;
    }

    public CarrelloDTO getCarrelloDTO() {
        return carrelloDTO;
    }

    public void setCarrelloDTO(CarrelloDTO carrelloDTO) {
        this.carrelloDTO = carrelloDTO;
    }
}

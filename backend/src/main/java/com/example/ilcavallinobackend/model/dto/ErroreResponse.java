package com.example.ilcavallinobackend.model.dto;

public class ErroreResponse {
    private int status;
    private String messaggio;

    public ErroreResponse(int status, String messaggio){
        this.status=status;
        this.messaggio=messaggio;
    }
    public int getStatus(){
        return status;
    }

    public String getMessaggio(){
        return messaggio;
    }
}

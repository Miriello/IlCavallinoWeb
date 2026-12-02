package com.example.ilcavallinobackend.exception;

public class NonTrovatoException extends RuntimeException{
    public NonTrovatoException(String errore){
        super(errore);
    }
}

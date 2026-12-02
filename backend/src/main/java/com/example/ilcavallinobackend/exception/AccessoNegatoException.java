package com.example.ilcavallinobackend.exception;

public class AccessoNegatoException extends RuntimeException {

    public AccessoNegatoException(String errore){
        super(errore);
    }
}


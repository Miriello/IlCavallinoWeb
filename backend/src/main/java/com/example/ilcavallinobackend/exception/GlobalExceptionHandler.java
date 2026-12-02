package com.example.ilcavallinobackend.exception;

import com.example.ilcavallinobackend.model.dto.ErroreResponse;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

@RestControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler(AccessoNegatoException.class)
    public ResponseEntity<ErroreResponse> accessoNegato (AccessoNegatoException ex){
        ErroreResponse er = new ErroreResponse(403,ex.getMessage());
        return ResponseEntity.status(HttpStatus.FORBIDDEN).body(er);
    }

    @ExceptionHandler(ErroreInserimentoException.class)
    public ResponseEntity<ErroreResponse> erroreInserimento (ErroreInserimentoException ex){
        ErroreResponse er = new ErroreResponse(400,ex.getMessage());
        return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(er);
    }

    @ExceptionHandler(NonTrovatoException.class)
    public ResponseEntity<ErroreResponse> nonTrovato(NonTrovatoException ex){
        ErroreResponse er = new ErroreResponse(404, ex.getMessage());
        return ResponseEntity.status(HttpStatus.NOT_FOUND).body(er);
    }

    @ExceptionHandler(ErroreLatoServerException.class)
    public ResponseEntity<ErroreResponse> erroreLatoServer(ErroreLatoServerException ex){
        ErroreResponse er = new ErroreResponse(500, ex.getMessage());
        return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(er);
    }
}

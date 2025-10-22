package com.mangelos.mangelos_api.controller;

import org.springframework.dao.DataIntegrityViolationException; // For duplicate keys etc.
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.HttpStatusCode;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.FieldError; // To get field names
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ControllerAdvice;
import org.springframework.web.bind.annotation.ExceptionHandler; // For other exception types
import org.springframework.web.context.request.WebRequest;
import org.springframework.web.servlet.mvc.method.annotation.ResponseEntityExceptionHandler;

import java.util.HashMap;
import java.util.Map;

@ControllerAdvice // This annotation makes the class handle exceptions globally
public class GlobalExceptionHandler extends ResponseEntityExceptionHandler {

    // Handles validation errors triggered by @Valid
    @Override
    protected ResponseEntity<Object> handleMethodArgumentNotValid(
            MethodArgumentNotValidException ex, HttpHeaders headers, HttpStatusCode status, WebRequest request) {
        
        Map<String, String> errors = new HashMap<>();
        // Extract field name and the specific error message defined in the model
        ex.getBindingResult().getFieldErrors().forEach(error -> {
            String fieldName = error.getField();
            String errorMessage = error.getDefaultMessage();
            errors.put(fieldName, errorMessage);
        });
        
        // Return a map of field -> error message with a 400 status
        logger.warn("Validation errors: " + errors); // Log the validation errors
        return new ResponseEntity<>(errors, HttpStatus.BAD_REQUEST);
    }

    // Handles errors related to database constraints (e.g., unique email violation)
    @ExceptionHandler(DataIntegrityViolationException.class)
    public ResponseEntity<Object> handleDataIntegrityViolation(
            DataIntegrityViolationException ex, WebRequest request) {
        
        String mostSpecificCauseMessage = ex.getMostSpecificCause().getMessage();
        Map<String, String> error = new HashMap<>();
        
        // Basic check for unique constraint violation (often mentions 'Duplicate entry')
        if (mostSpecificCauseMessage.contains("Duplicate entry")) {
             if (mostSpecificCauseMessage.contains("'users.email'")) { // Check if it's the email constraint
                 error.put("email", "El email ya está registrado.");
             } else {
                 // Generic duplicate error if we can't identify the field
                 error.put("databaseError", "Violación de restricción de unicidad.");
             }
             logger.warn("Data integrity violation: " + mostSpecificCauseMessage);
             return new ResponseEntity<>(error, HttpStatus.BAD_REQUEST); // 400 Bad Request for duplicate data
        }

        // Handle other integrity violations if necessary, otherwise return a generic 500
        logger.error("Unexpected data integrity violation", ex);
        error.put("databaseError", "Error de integridad de datos inesperado.");
        return new ResponseEntity<>(error, HttpStatus.INTERNAL_SERVER_ERROR);
    }

    // Optional: A generic handler for any other unexpected exceptions
    @ExceptionHandler(Exception.class)
    public ResponseEntity<Object> handleAllOtherExceptions(Exception ex, WebRequest request) {
        Map<String, String> error = new HashMap<>();
        error.put("error", "Ha ocurrido un error inesperado en el servidor.");
        logger.error("Unexpected server error", ex); // Log the full stack trace
        return new ResponseEntity<>(error, HttpStatus.INTERNAL_SERVER_ERROR);
    }
}
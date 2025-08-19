package com.app.servicefinder.exception;

public class ApiException extends RuntimeException {
    public ApiException(String message) {
        super(message);
    }
}
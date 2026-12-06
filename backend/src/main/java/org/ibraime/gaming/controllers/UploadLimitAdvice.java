package org.ibraime.gaming.controllers;

import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.multipart.MaxUploadSizeExceededException;

/**
 * Spring checks the multipart size limit before calling any controller,
 * so the error has to be handled here, globally, instead of in ImageController.
 */
@RestControllerAdvice
public class UploadLimitAdvice {

	/** Answers 413 with a short JSON message instead of a 500 with the stack trace. */
	@ExceptionHandler(MaxUploadSizeExceededException.class)
	public ResponseEntity<Map<String, String>> tooBig() {
		return ImageController.error(HttpStatus.PAYLOAD_TOO_LARGE, "The image must be 2 MB or smaller.");
	}
}

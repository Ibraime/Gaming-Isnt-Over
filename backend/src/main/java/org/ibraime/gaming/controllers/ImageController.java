package org.ibraime.gaming.controllers;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.Arrays;
import java.util.Map;
import java.util.UUID;

import org.ibraime.gaming.config.ImageConfig;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

/**
 * Upload of product and employee pictures.
 * The file is saved with a random name in the uploads folder and served by ImageConfig at /images/{name}.
 */
@CrossOrigin(origins = "http://localhost:8100")
@RestController
public class ImageController {

	static final long MAX_BYTES = 2 * 1024 * 1024;

	private final ImageConfig config;

	public ImageController(ImageConfig config) {
		this.config = config;
	}

	/**
	 * Saves an uploaded picture.
	 * @param file multipart field "file": JPG, PNG or WebP up to 2 MB
	 * @return {"fileName": "/images/<random>.<ext>"} to store in the product or employee
	 */
	@PostMapping("/images")
	public ResponseEntity<Map<String, String>> upload(@RequestParam("file") MultipartFile file) throws IOException {
		if (file.isEmpty() || file.getSize() > MAX_BYTES) {
			return error(HttpStatus.BAD_REQUEST, "The image must be between 1 byte and 2 MB.");
		}
		byte[] bytes = file.getBytes();
		// The type comes from the file content, not from its name or the Content-Type the client sends,
		// so a script or HTML page renamed to .png is rejected
		String ext = detectExtension(bytes);
		if (ext == null) {
			return error(HttpStatus.UNSUPPORTED_MEDIA_TYPE, "Only JPG, PNG or WebP images are allowed.");
		}
		// Random name: the client never chooses the path (no "../" tricks, no overwriting other files)
		String name = UUID.randomUUID() + "." + ext;
		Path dir = config.uploadsDir();
		Files.createDirectories(dir);
		Files.write(dir.resolve(name), bytes);
		return ResponseEntity.status(HttpStatus.CREATED).body(Map.of("fileName", "/images/" + name));
	}

	/**
	 * Recognizes the image format by its first bytes ("magic numbers").
	 * @param b file content
	 * @return "jpg", "png", "webp" or null if it is none of them
	 */
	static String detectExtension(byte[] b) {
		if (b.length >= 3 && (b[0] & 0xFF) == 0xFF && (b[1] & 0xFF) == 0xD8 && (b[2] & 0xFF) == 0xFF) {
			return "jpg";
		}
		if (b.length >= 8 && Arrays.equals(Arrays.copyOf(b, 8),
				new byte[] { (byte) 0x89, 'P', 'N', 'G', '\r', '\n', 0x1A, '\n' })) {
			return "png";
		}
		if (b.length >= 12 && new String(b, 0, 4, StandardCharsets.US_ASCII).equals("RIFF")
				&& new String(b, 8, 4, StandardCharsets.US_ASCII).equals("WEBP")) {
			return "webp";
		}
		return null;
	}

	/**
	 * Builds a JSON error answer.
	 * @param status HTTP status
	 * @param message text for the user
	 */
	static ResponseEntity<Map<String, String>> error(HttpStatus status, String message) {
		return ResponseEntity.status(status).body(Map.of("error", message));
	}
}

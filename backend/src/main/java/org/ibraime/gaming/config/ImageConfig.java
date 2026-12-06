package org.ibraime.gaming.config;

import java.io.IOException;
import java.io.UncheckedIOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.ResourceHandlerRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

/**
 * Serves the uploaded pictures as static files at /images/**.
 * The folder is set with gaming.uploads-dir (default: "uploads" next to where the app runs).
 */
@Configuration
public class ImageConfig implements WebMvcConfigurer {

	@Value("${gaming.uploads-dir:uploads}")
	private String uploadsDir;

	/** Absolute, normalized path of the uploads folder. */
	public Path uploadsDir() {
		return Paths.get(uploadsDir).toAbsolutePath().normalize();
	}

	/**
	 * Maps /images/** to the uploads folder.
	 * @param registry Spring MVC static resource registry
	 */
	@Override
	public void addResourceHandlers(ResourceHandlerRegistry registry) {
		try {
			Files.createDirectories(uploadsDir());
		} catch (IOException e) {
			throw new UncheckedIOException(e);
		}
		// The location must end with "/" or Spring treats it as a file and every image gives 404
		String location = uploadsDir().toUri().toString();
		registry.addResourceHandler("/images/**").addResourceLocations(location.endsWith("/") ? location : location + "/");
	}
}

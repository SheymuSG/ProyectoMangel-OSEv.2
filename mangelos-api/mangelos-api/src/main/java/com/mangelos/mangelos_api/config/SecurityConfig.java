package com.mangelos.mangelos_api.config; // Asegúrate que tu package sea correcto

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.config.annotation.web.configurers.AbstractHttpConfigurer;

@Configuration
@EnableWebSecurity
public class SecurityConfig {

    // Lista de rutas públicas, incluyendo las de Swagger
    private static final String[] SWAGGER_WHITELIST = {
        "/swagger-ui.html",
        "/swagger-ui/**",
        "/v3/api-docs/**", // Especificación OpenAPI v3
        "/swagger-resources/**",
        "/webjars/**"
    };

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
        http
            .csrf(AbstractHttpConfigurer::disable) // Desactiva CSRF
            .authorizeHttpRequests(auth -> auth
                // Permite acceso PÚBLICO a las rutas de Swagger
                .requestMatchers(SWAGGER_WHITELIST).permitAll()
                // Permite acceso PÚBLICO a tu API (puedes restringir esto después si quieres)
                .requestMatchers("/api/**").permitAll()
                // Cualquier otra petición requiere autenticación (si tuvieras otras páginas fuera de /api)
                .anyRequest().authenticated()
            );
        return http.build();
    }
}
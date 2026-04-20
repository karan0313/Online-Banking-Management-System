package com.banking.config;

import io.swagger.v3.oas.models.*;
import io.swagger.v3.oas.models.info.*;
import io.swagger.v3.oas.models.security.*;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class SwaggerConfig {

    @Bean
    public OpenAPI bankingOpenAPI() {

        SecurityScheme securityScheme = new SecurityScheme()
                .type(SecurityScheme.Type.HTTP)
                .scheme("bearer")
                .bearerFormat("JWT")
                .in(SecurityScheme.In.HEADER)
                .name("Authorization");

        SecurityRequirement securityRequirement =
                new SecurityRequirement()
                        .addList("Bearer Authentication");

        return new OpenAPI()
                .info(new Info()
                        .title("🏦 Online Banking Management System")
                        .description("Complete Banking REST API " +
                                "with JWT Authentication")
                        .version("1.0.0")
                        .contact(new Contact()
                                .name("Karan Ganesan")
                                .email("karanganesan0313@gmail.com")))
                .addSecurityItem(securityRequirement)
                .components(new Components()
                        .addSecuritySchemes(
                                "Bearer Authentication",
                                securityScheme));
    }
}
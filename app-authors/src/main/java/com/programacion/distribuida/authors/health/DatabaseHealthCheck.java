package com.programacion.distribuida.authors.health;


import jakarta.enterprise.context.ApplicationScoped;
import jakarta.inject.Inject;
import org.eclipse.microprofile.health.HealthCheck;
import org.eclipse.microprofile.health.HealthCheckResponse;
import org.eclipse.microprofile.health.Liveness;
import org.eclipse.microprofile.health.Readiness;

import javax.sql.DataSource;
import java.sql.Connection;

@Liveness
@Readiness
@ApplicationScoped
public class DatabaseHealthCheck implements HealthCheck {

    @Inject
    DataSource dataSource;

    @Override
    public HealthCheckResponse call() {
        try (Connection connection = dataSource.getConnection()) {
            boolean valid = connection.isValid(2);
            var builder = HealthCheckResponse.named("Comprobación del estado de la conexión a la base de datos");
            return valid
                    ? builder.up().withData("database", "PostgreSQL").build()
                    : builder.down().build();
        } catch (Exception e) {
            return HealthCheckResponse.named("Comprobación del estado de la conexión a la base de datos")
                    .down()
                    .withData("error", e.getMessage() == null ? "desconocida" : e.getMessage())
                    .build();
        }
    }

}

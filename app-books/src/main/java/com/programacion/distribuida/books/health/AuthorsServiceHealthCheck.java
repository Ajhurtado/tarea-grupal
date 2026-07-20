package com.programacion.distribuida.books.health;

import io.smallrye.faulttolerance.api.CircuitBreakerMaintenance;
import io.smallrye.faulttolerance.api.CircuitBreakerState;
import jakarta.enterprise.context.ApplicationScoped;
import jakarta.inject.Inject;
import org.eclipse.microprofile.health.HealthCheck;
import org.eclipse.microprofile.health.HealthCheckResponse;
import org.eclipse.microprofile.health.Readiness;

@Readiness
@ApplicationScoped
public class AuthorsServiceHealthCheck implements HealthCheck {

    @Inject
    CircuitBreakerMaintenance maintenance;

    @Override
    public HealthCheckResponse call() {
        CircuitBreakerState state = maintenance.currentState("authorsCircuitBreaker");
        boolean up = state != CircuitBreakerState.OPEN;

        var builder = HealthCheckResponse.named("Disponibilidad del servicio para autores")
                .withData("circuitBreakerState", state.name());

        return up ? builder.up().build() : builder.down().build();
    }

}

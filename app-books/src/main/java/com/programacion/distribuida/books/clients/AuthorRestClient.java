package com.programacion.distribuida.books.clients;

import com.programacion.distribuida.books.dtos.AuthorDto;
import io.smallrye.faulttolerance.api.CircuitBreakerName;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.MediaType;
import org.eclipse.microprofile.faulttolerance.CircuitBreaker;
import org.eclipse.microprofile.faulttolerance.Fallback;
import org.eclipse.microprofile.faulttolerance.Retry;
import org.eclipse.microprofile.rest.client.inject.RegisterRestClient;


import java.time.temporal.ChronoUnit;
import java.util.List;

@Path("/authors")
@Produces(MediaType.APPLICATION_JSON)
@Consumes(MediaType.APPLICATION_JSON)
@RegisterRestClient(baseUri = "stork://authors-api")
public interface AuthorRestClient {

    @GET
    @Path("/find/{isbn}")
    @Retry(maxRetries = 3, delay = 200)
    @CircuitBreaker(requestVolumeThreshold = 4, failureRatio = 0.75, delay = 5000, delayUnit = ChronoUnit.MILLIS)
    @CircuitBreakerName("authorsCircuitBreaker")
    @Fallback(fallbackMethod = "fallbackFindByBook")
    List<AuthorDto> findByBook(@PathParam("isbn") String isbn);

    default List<AuthorDto> fallbackFindByBook(String isbn) {
        AuthorDto author = AuthorDto.builder()
                .id(0)
                .name("Autor no disponible (fallback)")
                .build();
        return List.of(author);
    }
}

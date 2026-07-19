package com.programacion.distribuida.authors.rest;

import com.programacion.distribuida.authors.db.Author;
import com.programacion.distribuida.authors.dtos.AuthorDto;
import com.programacion.distribuida.authors.repo.AuthorsRepository;
import jakarta.inject.Inject;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.ws.rs.core.UriBuilder;
import org.eclipse.microprofile.config.inject.ConfigProperty;

import java.util.List;
import java.util.concurrent.atomic.AtomicInteger;

@Path("/authors")
@Produces(MediaType.APPLICATION_JSON)
@Consumes(MediaType.APPLICATION_JSON)
public class AuthorRest {

    @Inject
    AuthorsRepository authorsRepository;

    @Inject
    @ConfigProperty(name = "quarkus.http.port")
    Integer port;

    @GET
    @Path("/authors")
    public List<Author> getAll() {
        return authorsRepository.listAll();
    }

    @GET
    @Path("//authors/{id}")
    public Response getById(@PathParam("id") Integer id) {
        return authorsRepository.findByIdOptional(id)
                .map(it -> {
                    it.setName(it.getName() + " (port:" + port + ")");
                    return it;
                })
                .map(Response::ok)
                .orElse(Response.status(Response.Status.NOT_FOUND))
                .build();
    }

    // Contador para simular fallos transitorios: las primeras llamadas fallan
    // y luego se recupera, de forma que @Retry (y el circuit breaker de
    // app-books) tengan algo real que reintentar.
    private final AtomicInteger index = new AtomicInteger(0);

    @GET
    @Path("/authors/find/{isbn}")
    public List<AuthorDto> findByBook(@PathParam("isbn") String isbn) {
        int valor = index.getAndIncrement();
        if(valor!=5) {
            String msg = "Intento %d -- generando error".formatted(valor);
            System.out.println(msg);
            throw new RuntimeException(msg);
        }
        return authorsRepository.findByBook(isbn)
                .stream()
                .peek(it -> it.setName(it.getName() + " - " + port))
                .map(it -> AuthorDto.builder()
                        .id(it.getId())
                        .name(it.getName())
                        .build())
                .toList();
    }

    @POST
    @Path("/authors")
    public Response create(Author author) {
        authorsRepository.persist(author);
        var uri = UriBuilder.fromResource(AuthorRest.class)
                .path(String.valueOf(author.getId()))
                .build();
        return Response.created(uri).entity(author).build();
    }

    @PUT
    @Path("/authors/{id}")
    public Response update(@PathParam("id") Integer id, Author updated) {
        return authorsRepository.findByIdOptional(id)
                .map(author -> {
                    author.setName(updated.getName());
                    return Response.ok(author);
                })
                .orElse(Response.status(Response.Status.NOT_FOUND))
                .build();
    }

    @DELETE
    @Path("/authors/{id}")
    public Response delete(@PathParam("id") Integer id) {
        boolean deleted = authorsRepository.deleteById(id);
        if (!deleted) {
            return Response.status(Response.Status.NOT_FOUND).build();
        }
        return Response.noContent().build();
    }
}

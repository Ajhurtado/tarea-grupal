package com.programacion.distribuida.books.rest;


import com.programacion.distribuida.books.clients.AuthorRestClient;
import com.programacion.distribuida.books.db.Book;
import com.programacion.distribuida.books.dtos.BookDto;
import com.programacion.distribuida.books.repo.BookRepository;
import jakarta.inject.Inject;
import jakarta.transaction.Transactional;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.ws.rs.core.UriBuilder;
import org.eclipse.microprofile.rest.client.inject.RestClient;

import java.util.List;

@Path("/books")
@Produces(MediaType.APPLICATION_JSON)
@Consumes(MediaType.APPLICATION_JSON)
@Transactional
public class BookRest {

    final BookRepository bookRepository;
    final AuthorRestClient client;

    @Inject
    public BookRest(BookRepository bookRepository, @RestClient AuthorRestClient client) {
        this.bookRepository = bookRepository;
        this.client = client;
    }

    private BookDto toDto(Book book) {
        var authors = client.findByBook(book.getIsbn());
        return BookDto.builder()
                .isbn(book.getIsbn())
                .title(book.getTitle())
                .price(book.getPrice())
                .authors(authors)
                .inventorySold(book.getInventory() != null ? book.getInventory().getSold() : null)
                .inventorySupplied(book.getInventory() != null ? book.getInventory().getSupplied() : null)
                .build();
    }

    @GET
    public List<BookDto> findAll() {
        return bookRepository.streamAll()
                .map(this::toDto)
                .toList();
    }

    @GET
    @Path("/{isbn}")
    public Response findByIsbn(@PathParam("isbn") String isbn) {
        return bookRepository.findByIdOptional(isbn)
                .map(this::toDto)
                .map(Response::ok)
                .orElse(Response.status(Response.Status.NOT_FOUND))
                .build();
    }

    @POST
    public Response create(@Valid Book book) {
        bookRepository.persist(book);
        var uri = UriBuilder.fromResource(BookRest.class)
                .path(book.getIsbn())
                .build();
        return Response.created(uri).entity(toDto(book)).build();
    }

    @PUT
    @Path("/{isbn}")
    public Response update(@PathParam("isbn") String isbn, @Valid Book updated) {
        return bookRepository.findByIdOptional(isbn)
                .map(book -> {
                    book.setTitle(updated.getTitle());
                    book.setPrice(updated.getPrice());
                    return Response.ok(toDto(book));
                })
                .orElse(Response.status(Response.Status.NOT_FOUND))
                .build();
    }

    @DELETE
    @Path("/{isbn}")
    public Response delete(@PathParam("isbn") String isbn) {
        boolean deleted = bookRepository.deleteById(isbn);
        if (!deleted) {
            return Response.status(Response.Status.NOT_FOUND).build();
        }
        return Response.noContent().build();
    }

}

package com.programacion.distribuida.authors.db;

import jakarta.persistence.Column;
import jakarta.persistence.Embeddable;
import lombok.Getter;
import lombok.Setter;

import java.util.Objects;

@Embeddable
@Getter
@Setter
public class BookAuthorId {

    @Column(name = "book_isbn")
    private String bookIsbn;

    @Column(name = "authors_id")
    private Integer authorId;


}

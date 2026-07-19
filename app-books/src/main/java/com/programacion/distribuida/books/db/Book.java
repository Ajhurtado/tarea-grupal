package com.programacion.distribuida.books.db;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.OneToOne;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.Setter;
import lombok.ToString;

@Entity
@Table(name = "books")
@Getter
@Setter
@ToString
public class Book {


    @Id
    private String isbn;

    private Integer version;

    private String title;

    private Double price;

    @OneToOne(mappedBy = "book")
    @ToString.Exclude
    private Inventory inventory;
}

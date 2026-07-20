package com.programacion.distribuida.books.db;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import lombok.ToString;
import java.util.Objects;

@Entity
@Table(name = "inventorys")
@Getter
@Setter
@ToString
public class Inventory {

    @Id
    @OneToOne
    @JoinColumn(name = "book_isbn")
    @ToString.Exclude
    private Book book;

    private Integer sold;
    private Integer supplied;
    private Integer version;

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (o == null || getClass() != o.getClass()) return false;
        Inventory inventory = (Inventory) o;
        return Objects.equals(book, inventory.book);
    }

    @Override
    public int hashCode() {
        return Objects.hash(book);
    }
}

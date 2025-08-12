import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import UserBookGrid from "./UserBookGrid";

describe("UserBookGrid", () => {
  const mockBooks = [
    { id: 1, title: "1984", cover_url: "1234567890" },
    { id: 2, title: "Le Meilleur des mondes", cover_url: "0987654321" }
  ];

  test("affiche le titre", () => {
    render(
      <MemoryRouter>
        <UserBookGrid title="Ma bibliothèque" books={mockBooks} />
      </MemoryRouter>
    );
    expect(screen.getByText("Ma bibliothèque")).toBeInTheDocument();
  });

  test("affiche un message si la liste est vide", () => {
    render(
      <MemoryRouter>
        <UserBookGrid title="Ma bibliothèque vide" books={[]} />
      </MemoryRouter>
    );
    expect(screen.getByText("Aucun livre dans cette liste.")).toBeInTheDocument();
  });
});

import { useEffect, useState } from "react";
import { getOneUser } from "../api/apiUser";
import { IUser } from "../@types";
import { Link } from "react-router-dom";
import { useAuthStore } from "../utils/store/useAuthStore";
import UserBookGrid from "../components/UserBookGrid";

type UserLibraryPageProps = {
  type: "read" | "to-read";
};

const UserLibraryPage = ({ type }: UserLibraryPageProps) => {
  const { user } = useAuthStore();
  const [localUser, setLocalUser] = useState<IUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchUser() {
      if (!user?.id) {
        setError("Utilisateur non connecté");
        setLoading(false);
        return;
      }

      try {
        const userData = await getOneUser();
        setLocalUser(userData);
      } catch (err) {
        setError("Erreur lors du chargement de l'utilisateur.");
      } finally {
        setLoading(false);
      }
    }

    fetchUser();
  }, [user]);

  if (loading) return <p className="text-center mt-10">Chargement...</p>;
  if (error) return <p className="text-center mt-10 text-red-500">{error}</p>;
  if (!localUser) return null;

  const books = type === "read" ? localUser.books_already_read : localUser.books_wish_read;

  const title = type === "read" ? `Mes livres lus : ${books.length}` : `Mes livres à lire : ${books.length}`;

  return (
    <section className="content pt-10 pb-20">
      <Link to="/profile" className="block text-gray-800 hover:text-yellow-700 hover:underline mb-2 font-body tracking-widest px-4 sm:px-10">
        ← Retour au profil
      </Link>

      <UserBookGrid title={title} books={books} />
    </section>
  );
};

export default UserLibraryPage;

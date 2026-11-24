import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchDeresTypes, setSearch } from "./redux/slices/deresSlice";
import DereCard from "./components/DereCard";

const App = () => {
  const dispatch = useDispatch();
  const { items, favorites, status, search } = useSelector(
    (state) => state.deres,
  );

  useEffect(() => {
    dispatch(fetchDeresTypes());
  }, [dispatch]);

  const filteredItems = items.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="min-h-screen bg-slate-900 text-white p-6">
      <h1 className="font-bold text-3xl mb-2">Типи Дере:</h1>
      <p>Обрано: {favorites.length}</p>

      <input type="text" value={search} onChange={event => dispatch(setSearch(event.target.value))} placeholder="Пошук..." className="mb-6 w-full rounded-lg bg-slate-800 px-4 py-2 mt-2" />

      {status === "loading" && <p>Завантаження...</p>}
      {status === "error" && <p>Помилка завантаження</p>}
      {status === "success" && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((dere) => (
            <DereCard dere={dere} key={dere.id} />
          ))}
        </div>
      )}
    </div>
  );
};

export default App;

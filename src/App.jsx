import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchDeresTypes, setCategory, setSearch, toggleSort } from "./redux/slices/deresSlice";
import DereCard from "./components/DereCard";

const App = () => {
  const dispatch = useDispatch();
  const { items, favorites, status, search, sortAsc, category } = useSelector(
    (state) => state.deres,
  );

  useEffect(() => {
    dispatch(fetchDeresTypes());
  }, [dispatch]);

  const categories = ["all", ...new Set(items.map(item => 
    item.category
  ).filter(Boolean))];

  const filteredAndSortedItems = [...items]
  .sort((a, b) =>
    sortAsc ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name) 
  )
  .filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="min-h-screen bg-slate-900 text-white p-6">
      <h1 className="font-bold text-3xl mb-2">Типи Дере:</h1>

      <div className="flex items-center justify-between">
        <p className="">Обрано: {favorites.length}</p>
        <button onClick={() => dispatch(toggleSort())} className="mb-6 rounded-lg bg-fuchsia-600 text-white px-4 py-2 font-medium hover:bg-fuchsia-900 cursor-pointer">{sortAsc ? "А → Я ↑" : "Я → А ↓"}</button>
      </div>

      <p>Обрано: {favorites.length}</p>

      <input type="text" value={search} onChange={event => dispatch(setSearch(event.target.value))} placeholder="Пошук..." className="mb-6 w-full rounded-lg bg-slate-800 px-4 py-2 mt-2" />

      <div className="flex flex-wrap mb-6 gap-2">
        {categories.map(cat => (
          <button key={cat} className={`rounded-full px-4 py-1.5 text-sm font-medium capitalize transition ${category === cat ? "text-white bg-pink-500" : "bg-slate-500 text-slate-300 hover:bg-slate-700"}`} onClick={() => dispatch(setCategory(cat))}>{cat === "all" ? "Усі" : cat}</button>
        ))}
      </div>

      {status === "loading" && <p>Завантаження...</p>}
      {status === "error" && <p>Помилка завантаження</p>}
      {status === "success" && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredAndSortedItems.map((dere) => (
            <DereCard dere={dere} key={dere.id} />
          ))}
        </div>
      )}
    </div>
  );
};

export default App;

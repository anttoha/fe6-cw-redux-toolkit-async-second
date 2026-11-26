import React from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { toggleFavorite } from '../redux/slices/deresSlice';

const DereCard = ({dere}) => {
  const dispatch = useDispatch();
  const isFavorite = useSelector(state => state.deres.favorites.includes(dere.id));

  return (
    <div className='overflow-hidden rounded-xl bg-slate-800'>
      <img src={dere.image} alt={dere.character} className='w-full h-64 object-contain' />
      <div className="p-4">
        <div className="items-center justify-between flex">
          <h2 className="text-xl font-bold">{dere.name}</h2>
          <span className="text-green-200">{dere.slug} {dere.japanese && `(${dere.japanese})`}</span>
        </div>

        <p className='mt-2 text-sm text-violet-500'>{dere.description}</p>
        <p className="mt-3 text-xs text-amber-200">{dere.character} ·{dere.anime}</p>
        <button className={`mt-4 w-full rounded-lg py-2 font-medium ${isFavorite ? 'bg-pink-500' : 'bg-slate-700 hover:bg-slate-600'}`} onClick={() => dispatch(toggleFavorite(dere.id))}>
          {isFavorite ? "♥ В обраному" : "♡ Додати в обране"}
        </button>
      </div>
      </div>
  );
};

export default DereCard;
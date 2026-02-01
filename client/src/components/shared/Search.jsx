import React from 'react'
import { useDispatch, useSelector } from "react-redux";
import { resetSearch, setFilterParams, setJobs, setSuccess } from "../../feature/jobs/jobSlice";
import { filterJobs } from '../../http';

const Search = () => {
    const dispatch = useDispatch();
  const params = useSelector((state) => state.job.filterParams);

  const handleSearchInputChange = (e) => {
    const searchValue = e.target.value;
    dispatch(setFilterParams({search: searchValue}));
  };
  
  const handleSearch = async () => {
    // console.log(params);

    try {
      const {data} = await filterJobs(params);

      console.log(data);
      dispatch(setSuccess(data));
      dispatch(setJobs(data));
    } catch (error) {
      console.log(error);
    }
    finally{
      dispatch(resetSearch());
    }

  }
  return (
    <div className="relative flex items-center w-full max-w-lg group">
      <div className="relative flex-1">
        <input
          type="search"
          name="search"
          className={`
            w-full pl-12 pr-4 py-3.5 glass-card text-slate-100 text-base 
            rounded-2xl placeholder-slate-400 border border-slate-600/50
            focus:outline-none focus:ring-2 focus:ring-electric-400/50 
            focus:border-electric-400/70 focus:shadow-glow
            transition-all duration-300 
            hover:border-ocean-400/50 hover:shadow-md
            backdrop-blur-md bg-gradient-to-r from-slate-800/60 to-slate-900/60
            group-hover:from-slate-800/70 group-hover:to-slate-900/70
          `}
          placeholder="Search jobs by position..."
          aria-label="Search jobs"
          value={params.search}
          onChange={handleSearchInputChange}
        />
        
        {/* Search icon */}
        <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 group-focus-within:text-electric-400 transition-colors duration-300">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 20 20"
            fill="currentColor"
            className="h-5 w-5"
          >
            <path
              fillRule="evenodd"
              d="M9 3.5a5.5 5.5 0 100 11 5.5 5.5 0 000-11zM2 9a7 7 0 1112.452 4.391l3.328 3.329a.75.75 0 11-1.06 1.06l-3.329-3.328A7 7 0 012 9z"
              clipRule="evenodd"
            />
          </svg>
        </div>
      </div>

      {/* Premium search button */}
      <button
        onClick={handleSearch}
        className={`
          ml-3 px-6 py-3.5 bg-gradient-to-r from-ocean-500 to-electric-500 
          text-white rounded-2xl shadow-neon border border-ocean-400/30
          hover:from-ocean-400 hover:to-electric-400 hover:shadow-glow-lg
          hover:scale-105 active:scale-95 transform transition-all duration-300
          font-semibold text-sm flex items-center space-x-2
          disabled:opacity-50 disabled:cursor-not-allowed
          group/btn
        `}
        title="Search jobs"
      >
        <span>Search</span>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 20 20"
          fill="currentColor"
          className="h-4 w-4 group-hover/btn:translate-x-1 transition-transform duration-300"
        >
          <path
            fillRule="evenodd"
            d="M3 10a.75.75 0 01.75-.75h10.638L10.23 5.29a.75.75 0 111.04-1.08l5.5 5.25a.75.75 0 010 1.08l-5.5 5.25a.75.75 0 11-1.04-1.08l4.158-3.96H3.75A.75.75 0 013 10z"
            clipRule="evenodd"
          />
        </svg>
      </button>
      
      {/* Glowing effect on focus */}
      <div className={`
        absolute inset-0 rounded-2xl bg-gradient-to-r 
        from-ocean-500/20 via-electric-400/20 to-ocean-500/20 
        opacity-0 group-focus-within:opacity-100 
        transition-opacity duration-300 -z-10 blur-sm pointer-events-none
      `} />
    </div>
  )
}

export default Search
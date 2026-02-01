import axios from "axios";
import { enqueueSnackbar } from "notistack";
import { formatDistanceToNow } from "date-fns";
import React from "react";
import { deleteJob } from "../../http";

const Table = ({ jobs, getAllJobsData }) => {
  const formatCreatedAtDistance = (d) => {
    const date = new Date(d);
    return formatDistanceToNow(date, { addSuffix: true });
  };
  const handleDelete = async (id) => {
    try {
      const { data } = await deleteJob(id);
      enqueueSnackbar(data.message, {
        variant: "error",
        anchorOrigin: {
          vertical: "top",
          horizontal: "right",
        },
      });
      getAllJobsData();
    } catch (error) {
      console.log(error);
      enqueueSnackbar(error.response.data.message, {
        variant: "warning",
        anchorOrigin: {
          vertical: "top",
          horizontal: "center",
        },
      });
    }
  };
  return (
    <div className="mt-8 px-6 md:px-8">
      <div className="glass-card rounded-3xl border border-slate-700/50 shadow-2xl overflow-hidden backdrop-blur-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gradient-to-r from-slate-800/80 to-slate-900/80 backdrop-blur-sm">
              <tr className="border-b border-slate-700/50">
                <th scope="col" className="px-6 py-5 text-left text-xs font-bold uppercase tracking-wider text-electric-400 font-display">
                  Company name
                </th>
                <th scope="col" className="px-6 py-5 text-left text-xs font-bold uppercase tracking-wider text-electric-400 font-display">
                  Position
                </th>
                <th scope="col" className="px-6 py-5 text-left text-xs font-bold uppercase tracking-wider text-electric-400 font-display">
                  Work type
                </th>
                <th scope="col" className="px-6 py-5 text-left text-xs font-bold uppercase tracking-wider text-electric-400 font-display">
                  Location
                </th>
                <th scope="col" className="px-6 py-5 text-left text-xs font-bold uppercase tracking-wider text-electric-400 font-display">
                  Status
                </th>
                <th scope="col" className="px-6 py-5 text-left text-xs font-bold uppercase tracking-wider text-electric-400 font-display">
                  Created
                </th>
                <th scope="col" className="px-6 py-5 text-right text-xs font-bold uppercase tracking-wider text-electric-400 font-display">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/50">
              {jobs?.map((item, index) => {
                return (
                  <tr
                    key={item._id}
                    className={`
                      group hover:bg-slate-800/30 transition-all duration-300 hover-lift
                      ${index % 2 === 0 ? 'bg-slate-900/20' : 'bg-slate-800/20'}
                    `}
                  >
                    <td className="px-6 py-5">
                      <div className="flex items-center">
                        <div className="w-2 h-2 bg-gradient-to-r from-ocean-500 to-electric-500 rounded-full mr-3 opacity-80"></div>
                        <span className="font-semibold text-slate-100 group-hover:text-electric-400 transition-colors duration-300">
                          {item.company}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-5 text-slate-300 font-medium">{item.position}</td>
                    <td className="px-6 py-5">
                      <span className={`
                        inline-flex items-center px-3 py-1.5 rounded-xl text-xs font-bold uppercase tracking-wide
                        backdrop-blur-sm border transition-all duration-300 hover:scale-105
                        ${item.workType === "full-time" 
                          ? "bg-ocean-500/20 text-ocean-400 border-ocean-500/30 hover:bg-ocean-500/30" 
                          : item.workType === "part-time" 
                          ? "bg-electric-500/20 text-electric-400 border-electric-500/30 hover:bg-electric-500/30" 
                          : item.workType === "internship" 
                          ? "bg-lime-500/20 text-lime-400 border-lime-500/30 hover:bg-lime-500/30" 
                          : "bg-slate-500/20 text-slate-400 border-slate-500/30 hover:bg-slate-500/30"
                        }
                      `}>
                        {item.workType}
                      </span>
                    </td>
                    <td className="px-6 py-5 text-slate-300">{item.workLocation}</td>
                    <td className="px-6 py-5">
                      <span className={`
                        inline-flex items-center px-3 py-1.5 rounded-xl text-xs font-bold uppercase tracking-wide
                        backdrop-blur-sm transition-all duration-300 hover:scale-105
                        ${item.status === "interview"
                          ? "bg-success-500/20 text-success-400 border border-success-500/30 hover:bg-success-500/30 hover:shadow-glow"
                          : item.status === "reject"
                          ? "bg-danger-500/20 text-danger-400 border border-danger-500/30 hover:bg-danger-500/30"
                          : "bg-warning-500/20 text-warning-400 border border-warning-500/30 hover:bg-warning-500/30"
                        }
                      `}>
                        {item.status}
                      </span>
                    </td>
                    <td className="px-6 py-5 text-slate-400 text-sm">
                      {formatCreatedAtDistance(item.createdAt)}
                    </td>
                    <td className="px-6 py-5">
                      <div className="flex items-center justify-end space-x-3">
                        <button className="p-2 rounded-xl glass hover:bg-success-500/20 hover:border-success-400/50 transition-all duration-300 text-slate-400 hover:text-success-400 hover:shadow-glow group/edit">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            strokeWidth="2"
                            stroke="currentColor"
                            className="w-5 h-5 group-hover/edit:rotate-12 transition-transform duration-300"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10"
                            />
                          </svg>
                        </button>
                        <button 
                          onClick={() => handleDelete(item._id)}
                          className="p-2 rounded-xl glass hover:bg-danger-500/20 hover:border-danger-400/50 transition-all duration-300 text-slate-400 hover:text-danger-400 hover:shadow-glow group/delete"
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            strokeWidth="2"
                            stroke="currentColor"
                            className="w-5 h-5 group-hover/delete:rotate-12 transition-transform duration-300"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0"
                            />
                          </svg>
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        
        {/* Premium table footer gradient */}
        <div className="h-px bg-gradient-to-r from-transparent via-electric-400/50 to-transparent"></div>
      </div>
    </div>
  );
};

export default Table;

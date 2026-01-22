import React, { useEffect, useState } from "react";
import { Navbar } from "../components/shared";
import Modal from "../components/createModal/Modal";
import { getJobs } from "../http";
import { useDispatch, useSelector } from "react-redux";
import { setJobs, setSuccess } from "../feature/jobs/jobSlice";
import Table from "../components/table/Table";
import Pagination from "../components/pagination/Pagination";
import Category from "../components/category/Category";
import Search from "../components/shared/Search";
import Drawer from "../components/drawer/Drawer";

const Dashboard = () => {
  const [showModal, setShowModal] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const dispatch = useDispatch();
  const jobs = useSelector((state) => state.job.jobs);

  const totalJobs = useSelector((state) => state.job.totalJobs);
  
  const toggleDrawer = () => {
    setIsDrawerOpen(!isDrawerOpen);
  };
  const getAllJobsData = async () => {
    try {
      const { data } = await getJobs();
      console.log("geting job api:", data);
      dispatch(setSuccess(data));
      dispatch(setJobs(data));
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getAllJobsData();
  }, []);

  return (
    <>
      <Navbar toggleDrawer={toggleDrawer}/>
    
      <section className="min-h-screen bg-gradient-to-b from-gray-900 to-black-800 text-white-300 pt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header Section */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8 gap-4">
            <div>
              <h1 className="text-3xl font-bold text-white mb-2">Dashboard</h1>
              <p className="text-gray-400">Manage and track your job applications</p>
            </div>
            <button
              className="bg-gradient-to-r from-indigo-500 to-indigo-600 hover:from-indigo-600 hover:to-indigo-700 text-white font-semibold px-6 py-2.5 rounded-lg flex items-center gap-2 transition-all shadow-lg hover:shadow-xl"
              onClick={() => setShowModal(true)}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="2"
                stroke="currentColor"
                className="w-5 h-5"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 4.5v15m7.5-7.5h-15"
                />
              </svg>
              Add New Application
            </button>
          </div>

          {/* Category Filter */}
          <Category />

          {/* Search Bar - Mobile */}
          <div className="md:hidden mb-6">
            <Search />
          </div>

          {/* Modal */}
          {showModal && (
            <Modal
              setShowModal={setShowModal}
              getAllJobsData={getAllJobsData}
            />
          )}

          {/* Jobs Display */}
          {totalJobs === 0 ? (
            <div className="flex items-center justify-center min-h-96">
              <div className="text-center">
                <div className="text-6xl mb-4">📋</div>
                <p className="text-white text-xl font-semibold mb-2">No applications yet</p>
                <p className="text-gray-400 mb-6">Start tracking your job applications by adding one</p>
                <button
                  onClick={() => setShowModal(true)}
                  className="bg-indigo-500 hover:bg-indigo-600 text-white px-6 py-2 rounded-lg transition"
                >
                  Add Your First Application
                </button>
              </div>
            </div>
          ) : (
            <>
              <Table jobs={jobs} getAllJobsData={getAllJobsData} />
              <div className="my-12 w-full flex items-center justify-center">
                <Pagination />
              </div>
            </>
          )}
        </div>

        <Drawer isOpen={isDrawerOpen} onClose={toggleDrawer} />
      </section>
   
    </>
  );
};

export default Dashboard;

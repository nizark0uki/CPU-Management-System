'use client'
import { useState, useEffect } from 'react';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css'; // Required styles
import { supabase } from '@/lib/supabaseClient';
import WorkshopSelect from '@/app/components/WorkshopSelect';
import AttendanceForm from '@/app/components/AttendanceForm';

export default function AttendWorkshopPage() {
  const [workshops, setWorkshops] = useState([]);
  const [selectedWorkshopId, setSelectedWorkshopId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitLoading, setSubmitLoading] = useState(false);
  const [message, setMessage] = useState(null);

  useEffect(() => {
    async function fetchWorkshops() {
      const { data, error } = await supabase
        .from('workshops')
        .select('id, name, date')
        .order('date', { ascending: true });
      if (error) {
        toast.error('Failed to load workshops.');
      } else {
        setWorkshops(data || []);
        if (data.length > 0) {
          setSelectedWorkshopId(data[0].id); // Auto-select first workshop
        }
      }
      setLoading(false);
    }
    fetchWorkshops();
  }, []);

  const handleSubmit = async (formData) => {
    setMessage(null);
    if (!selectedWorkshopId) {
      setMessage({ type: 'error', text: 'Please select a workshop.' });
      toast.error('Please select a workshop.');
      return;
    }

    setSubmitLoading(true);

    const { data, error } = await supabase
      .from('attendance')
      .insert([{ ...formData, workshop_id: selectedWorkshopId }])
      .select()
      .single();

    if (error) {
      setMessage({ type: 'error', text: `Registration failed: ${error.message}` });
      toast.error(`Registration failed: ${error.message}`);
    } else {
      setMessage({ type: 'success', text: 'Registration successful! Thank you for attending.' });
      toast.success('Registration successful! Thank you for attending.');
    }

    setSubmitLoading(false);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-gray-500">Loading workshops...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-4 "> {/* Reduced py-8 to py-4 for less top space */}
      {/* Hero Section with Darkened Image and Overlay Text - Centered */}
      <div className="max-w-200 mx-auto px-4 sm:px-6 lg:px-8"> {/* Centering container matching content width */}
        <div className="relative w-full h-48 mb-6 overflow-hidden rounded-lg shadow-md"> {/* h-48 for compact height, mb-6 for spacing */}
          <img 
            src="/cpumembers.jpg" 
            alt="CPU Members" 
            className="w-full h-full object-cover" 
          />
          {/* Dark Overlay */}
          <div className="absolute inset-0 bg-black/30"></div> 
          {/* Overlay Text */}
          <div className="absolute inset-0 flex items-center justify-center">
            <h2 className="text-4xl font-bold text-white drop-shadow-lg text-center">
              CPU ISIMM
            </h2>
          </div>
        </div>
      </div>

      <div className="max-w-200 mx-auto px-4 sm:px-6 lg:px-8"> 
        

        <WorkshopSelect
          workshops={workshops}
          selectedId={selectedWorkshopId}
          onChange={setSelectedWorkshopId}
        />

        {selectedWorkshopId && (
          <AttendanceForm
            onSubmit={handleSubmit}
            submitLoading={submitLoading}
            message={message}
          />
        )}

        {workshops.length === 0 && !loading && (
          <div className="text-center py-12">
            <p className="text-gray-500">No workshops available at the moment.</p>
          </div>
        )}
      </div>

      {/* Toast Container - Place once in your app tree (e.g., here or in layout) */}
      <ToastContainer
        position="top-right"
        autoClose={4000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
    </div>
  );
}
'use client';

import { useParams } from 'next/navigation';
import { useState, useEffect } from 'react';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { supabase } from '@/lib/supabaseClient';
import AttendanceForm from '@/app/components/AttendanceForm';

export default function AttendWorkshopPage() {
  const { id } = useParams(); // workshop id from URL
  const [workshop, setWorkshop] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitLoading, setSubmitLoading] = useState(false);
  const [message, setMessage] = useState(null);

  useEffect(() => {
    async function fetchWorkshop() {
      const { data, error } = await supabase
        .from('workshops')
        .select('id, name, date')
        .eq('id', id)
        .single();
      if (error) {
        toast.error('Failed to load workshop.');
      } else {
        setWorkshop(data);
      }
      setLoading(false);
    }
    if (id) {
      fetchWorkshop();
    }
  }, [id]);

  const handleSubmit = async (formData) => {
    setMessage(null);
    if (!id) {
      setMessage({ type: 'error', text: 'No workshop selected.' });
      toast.error('No workshop selected.');
      return;
    }

    setSubmitLoading(true);

    const { data, error } = await supabase
      .from('attendance')
      .insert([{ ...formData, workshop_id: id }])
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
        <p className="text-gray-500">Loading workshop...</p>
      </div>
    );
  }

  if (!workshop) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-gray-500">Workshop not found.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-4 ">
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
        <AttendanceForm
          onSubmit={handleSubmit}
          submitLoading={submitLoading}
          message={message}
          workshopName={workshop.name}
        />

        {workshop.name === null && !loading && (
          <div className="text-center py-12">
            <p className="text-gray-500">No workshop details available.</p>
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
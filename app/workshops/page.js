'use client'
import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabaseClient';
import WorkshopTable from '@/app/components/WorkshopTable';
import WorkshopModal from '@/app/components/WorkshopModal';
import AuthGuard from '../components/AuthGuard';

export default function WorkshopsPage() {
  const [workshops, setWorkshops] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({ name: '', manager: '', committee: '', date: '' });

  const fetchWorkshops = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('workshops')
      .select('*')
      .order('date', { ascending: true });
    if (error) setError(error.message);
    else setWorkshops(data || []);
    setLoading(false);
  };

  useEffect(() => {
    fetchWorkshops();
  }, []);

  const resetForm = () => {
    setForm({ name: '', manager: '', committee: '', date: '' });
    setEditingId(null);
  };

  const openModal = (workshop = null) => {
    if (workshop) {
      setForm({
        name: workshop.name,
        manager: workshop.manager,
        committee: workshop.committee,
        date: workshop.date,
      });
      setEditingId(workshop.id);
    } else {
      resetForm();
    }
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    resetForm();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    if (editingId) {
      const { error: updateError } = await supabase
        .from('workshops')
        .update(form)
        .eq('id', editingId);
      if (updateError) {
        setError(updateError.message);
        return;
      }
    } else {
      const { error: insertError } = await supabase
        .from('workshops')
        .insert([form]);
      if (insertError) {
        setError(insertError.message);
        return;
      }
    }

    closeModal();
    fetchWorkshops();
  };

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this workshop?')) return;

    const { error } = await supabase.from('workshops').delete().eq('id', id);
    if (error) {
      setError(error.message);
    } else {
      fetchWorkshops();
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <AuthGuard>
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex justify-between items-center">
          <h1 className="text-3xl font-semibold text-gray-900">Workshops</h1>
          <button
            onClick={() => openModal()}
            className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors"
          >
            Add Workshop
          </button>
        </div>

        {error && (
          <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-md">
            <p className="text-sm text-red-800">{error}</p>
          </div>
        )}

        {loading ? (
          <div className="flex justify-center py-12">
            <p className="text-gray-500">Loading...</p>
          </div>
        ) : workshops.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500">No workshops available yet.</p>
          </div>
        ) : (
          <WorkshopTable workshops={workshops} onEdit={openModal} onDelete={handleDelete} />
        )}

        <WorkshopModal
          isOpen={isModalOpen}
          onClose={closeModal}
          form={form}
          onChange={handleChange}
          onSubmit={handleSubmit}
          editingId={editingId}
          error={error}
        />
      </div>
    </div>
    </AuthGuard>
  );
}
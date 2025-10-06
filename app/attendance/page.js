'use client'

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabaseClient';
import WorkshopSelect from '@/app/components/WorkshopSelect';
import AttendanceTable from '@/app/components/AttendanceTable';
import ListDivider from '@/app/components/ListDivider';
import AuthGuard from '../components/AuthGuard';

export default function AttendancePage() {
  const [workshops, setWorkshops] = useState([]);
  const [selectedWorkshopId, setSelectedWorkshopId] = useState(null);
  const [attendance, setAttendance] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchWorkshops() {
      const { data, error } = await supabase.from('workshops').select('id, name').order('date', { ascending: true });
      if (error) setError(error.message);
      else {
        setWorkshops(data || []);
        if (data.length > 0) setSelectedWorkshopId(data[0].id);
      }
      setLoading(false);
    }
    fetchWorkshops();
  }, []);

  useEffect(() => {
    if (selectedWorkshopId) {
      async function fetchAttendance() {
        setLoading(true);
        const { data, error } = await supabase.from('attendance').select('*').eq('workshop_id', selectedWorkshopId);
        if (error) setError(error.message);
        else setAttendance(data || []);
        setLoading(false);
      }
      fetchAttendance();
    }
  }, [selectedWorkshopId]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-gray-500">Loading...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-red-600">Error: {error}</p>
      </div>
    );
  }

  return (
    <AuthGuard>
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-semibold text-gray-900 mb-8">Attendance</h1>
          <WorkshopSelect
            workshops={workshops}
            selectedId={selectedWorkshopId}
            onChange={setSelectedWorkshopId}
          />
          {attendance.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500">No attendance records for this workshop.</p>
            </div>
          ) : (
            <>
              <AttendanceTable attendance={attendance} />
              <ListDivider attendants={attendance.map(a => ({ id: a.id, name: a.full_name }))} />
            </>
          )}
        </div>
      </div>
    </AuthGuard>
  );
}
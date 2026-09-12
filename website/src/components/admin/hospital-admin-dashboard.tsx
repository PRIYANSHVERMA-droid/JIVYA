"use client";

import * as React from "react";
import { Building2, Users, Bed, Activity, TrendingUp, Clock, AlertCircle } from "lucide-react";

/**
 * Hospital Admin Dashboard - Operations & Intelligence
 * 
 * Real-time operational visibility:
 * - Multi-department OPD queue
 * - Bed availability
 * - Staff utilization
 * - Patient flow metrics
 * - Department performance
 */

interface DepartmentMetrics {
  id: string;
  name: string;
  total_patients: number;
  active_consultations: number;
  avg_wait_time: number;
  occupancy_rate: number;
  doctors_available: number;
}

interface BedMetric {
  id: string;
  ward: string;
  total_beds: number;
  occupied_beds: number;
  available_beds: number;
}

interface HospitalAdminDashboardProps {
  hospitalId: string;
}

export function HospitalAdminDashboard({ hospitalId }: HospitalAdminDashboardProps) {
  const [departments, setDepartments] = React.useState<DepartmentMetrics[]>([]);
  const [beds, setBeds] = React.useState<BedMetric[]>([]);
  const [isLoading, setIsLoading] = React.useState(true);

  React.useEffect(() => {
    setIsLoading(true);
    // TODO: Fetch from API
    setTimeout(() => {
      setDepartments([
        {
          id: "1",
          name: "General Medicine",
          total_patients: 24,
          active_consultations: 3,
          avg_wait_time: 12,
          occupancy_rate: 75,
          doctors_available: 2,
        },
        {
          id: "2",
          name: "Cardiology",
          total_patients: 18,
          active_consultations: 2,
          avg_wait_time: 8,
          occupancy_rate: 60,
          doctors_available: 1,
        },
        {
          id: "3",
          name: "Orthopedics",
          total_patients: 15,
          active_consultations: 1,
          avg_wait_time: 20,
          occupancy_rate: 80,
          doctors_available: 1,
        },
        {
          id: "4",
          name: "Pediatrics",
          total_patients: 22,
          active_consultations: 2,
          avg_wait_time: 5,
          occupancy_rate: 70,
          doctors_available: 2,
        },
      ]);

      setBeds([
        {
          id: "1",
          ward: "ICU",
          total_beds: 10,
          occupied_beds: 9,
          available_beds: 1,
        },
        {
          id: "2",
          ward: "Ward A",
          total_beds: 30,
          occupied_beds: 24,
          available_beds: 6,
        },
        {
          id: "3",
          ward: "Ward B",
          total_beds: 25,
          occupied_beds: 18,
          available_beds: 7,
        },
        {
          id: "4",
          ward: "Isolation",
          total_beds: 8,
          occupied_beds: 3,
          available_beds: 5,
        },
      ]);

      setIsLoading(false);
    }, 500);
  }, [hospitalId]);

  const totalActivePatients = departments.reduce((sum, d) => sum + d.total_patients, 0);
  const totalOPDWait = Math.round(
    departments.reduce((sum, d) => sum + d.avg_wait_time, 0) / departments.length
  );
  const totalBedsAvailable = beds.reduce((sum, b) => sum + b.available_beds, 0);

  return (
    <div className="min-h-screen bg-bg-primary dark:bg-bg-primary text-text-primary">
      {/* Header */}
      <div className="border-b border-border-primary bg-bg-secondary dark:bg-bg-secondary px-6 py-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-2">
            <Building2 className="w-6 h-6 text-brand-700" />
            <h1 className="text-3xl font-bold tracking-tight">Hospital Operations</h1>
          </div>
          <p className="text-text-secondary text-sm">
            Real-time OPD, bed, and departmental performance dashboard
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="p-4 bg-bg-secondary dark:bg-bg-secondary border border-border-primary rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold uppercase tracking-widest text-text-secondary">
                Active OPD
              </span>
              <Users className="w-4 h-4 text-brand-700" />
            </div>
            <div className="text-3xl font-bold text-text-primary">{totalActivePatients}</div>
            <p className="text-xs text-text-muted mt-1">Total patients today</p>
          </div>

          <div className="p-4 bg-bg-secondary dark:bg-bg-secondary border border-border-primary rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold uppercase tracking-widest text-text-secondary">
                Avg Wait
              </span>
              <Clock className="w-4 h-4 text-clinical-600" />
            </div>
            <div className="text-3xl font-bold text-text-primary">{totalOPDWait} min</div>
            <p className="text-xs text-text-muted mt-1">Across all departments</p>
          </div>

          <div className="p-4 bg-bg-secondary dark:bg-bg-secondary border border-border-primary rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold uppercase tracking-widest text-text-secondary">
                Beds Available
              </span>
              <Bed className="w-4 h-4 text-success" />
            </div>
            <div className="text-3xl font-bold text-text-primary">{totalBedsAvailable}</div>
            <p className="text-xs text-text-muted mt-1">Out of {beds.reduce((sum, b) => sum + b.total_beds, 0)} total</p>
          </div>

          <div className="p-4 bg-bg-secondary dark:bg-bg-secondary border border-border-primary rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold uppercase tracking-widest text-text-secondary">
                Departments
              </span>
              <Activity className="w-4 h-4 text-brand-700" />
            </div>
            <div className="text-3xl font-bold text-text-primary">{departments.length}</div>
            <p className="text-xs text-text-muted mt-1">Active departments</p>
          </div>
        </div>

        {/* Departments Grid */}
        <div className="mb-8">
          <h2 className="text-xl font-bold text-text-primary mb-4">Department Status</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {departments.map((dept) => (
              <div key={dept.id} className="p-6 bg-bg-secondary dark:bg-bg-secondary border border-border-primary rounded-lg">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="font-bold text-text-primary text-lg">{dept.name}</h3>
                    <p className="text-xs text-text-muted mt-1">
                      {dept.active_consultations} active consultation{dept.active_consultations !== 1 ? "s" : ""}
                    </p>
                  </div>
                  <span className="px-2 py-1 bg-brand-50 dark:bg-brand-900/20 text-brand-700 dark:text-brand-300 text-xs font-semibold rounded">
                    {dept.doctors_available} Doctor{dept.doctors_available !== 1 ? "s" : ""}
                  </span>
                </div>

                <div className="space-y-3 mb-4 pt-4 border-t border-border-primary">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-semibold text-text-secondary">Patient Queue</span>
                      <span className="text-sm font-bold text-text-primary">{dept.total_patients}</span>
                    </div>
                    <div className="w-full bg-bg-tertiary dark:bg-bg-tertiary rounded-full h-2 overflow-hidden">
                      <div
                        className="bg-brand-700 h-full"
                        style={{ width: `${Math.min((dept.total_patients / 30) * 100, 100)}%` }}
                      ></div>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-semibold text-text-secondary">Avg Wait Time</span>
                      <span className="text-sm font-bold text-text-primary">{dept.avg_wait_time} min</span>
                    </div>
                    <div className="w-full bg-bg-tertiary dark:bg-bg-tertiary rounded-full h-2 overflow-hidden">
                      <div
                        className={`h-full ${
                          dept.avg_wait_time > 20 ? "bg-danger" : dept.avg_wait_time > 10 ? "bg-warning" : "bg-success"
                        }`}
                        style={{ width: `${Math.min((dept.avg_wait_time / 30) * 100, 100)}%` }}
                      ></div>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-semibold text-text-secondary">Occupancy Rate</span>
                      <span className="text-sm font-bold text-text-primary">{dept.occupancy_rate}%</span>
                    </div>
                    <div className="w-full bg-bg-tertiary dark:bg-bg-tertiary rounded-full h-2 overflow-hidden">
                      <div
                        className={`h-full ${
                          dept.occupancy_rate > 80 ? "bg-danger" : dept.occupancy_rate > 60 ? "bg-warning" : "bg-success"
                        }`}
                        style={{ width: `${dept.occupancy_rate}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bed Availability */}
        <div>
          <h2 className="text-xl font-bold text-text-primary mb-4">Bed Availability</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {beds.map((bed) => {
              const occupancyPercent = (bed.occupied_beds / bed.total_beds) * 100;
              return (
                <div key={bed.id} className="p-4 bg-bg-secondary dark:bg-bg-secondary border border-border-primary rounded-lg">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-semibold text-text-primary">{bed.ward}</h3>
                    <div className="flex items-center gap-2">
                      <Bed className="w-4 h-4 text-text-muted" />
                      <span className="text-sm font-bold text-success">{bed.available_beds} available</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-text-secondary">Occupied: {bed.occupied_beds}</span>
                      <span className="text-text-secondary">Total: {bed.total_beds}</span>
                    </div>
                    <div className="w-full bg-bg-tertiary dark:bg-bg-tertiary rounded-full h-3 overflow-hidden">
                      <div
                        className={`h-full transition-all ${
                          occupancyPercent > 90
                            ? "bg-danger"
                            : occupancyPercent > 70
                            ? "bg-warning"
                            : "bg-success"
                        }`}
                        style={{ width: `${occupancyPercent}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

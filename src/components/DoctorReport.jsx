import { FileText, Printer } from 'lucide-react';

export default function DoctorReport({ selectedMood, selectedSymptoms = [], flowLevel }) {
  const handlePrint = () => {
    window.print();
  };

  return (
    <section id="doctor-report" className="py-20 px-4 sm:px-6 bg-gradient-to-b from-[#FFF9F5] to-[#F8DCE8]/30">
      <div className="mx-auto max-w-4xl">
        <div className="glass-card rounded-[2.25rem] p-7 sm:p-10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#493748]/10">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-[#6B4E69]">
                <FileText className="h-3.5 w-3.5" />
                Doctor Visit Report
              </span>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-[#493748]">
                Personal Wellness Summary
              </h2>
            </div>
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-2 rounded-full bg-[#493748] px-5 py-2.5 text-xs font-semibold text-[#FFF9F5] shadow-md cursor-pointer"
            >
              <Printer className="h-4 w-4" /> Print / Save as PDF
            </button>
          </div>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
            <div className="rounded-2xl bg-white/85 p-4">
              <p className="text-xs text-[#493748]/65">Recorded Mood</p>
              <p className="font-semibold text-[#493748] capitalize mt-1">
                {selectedMood || 'Not recorded'}
              </p>
            </div>
            <div className="rounded-2xl bg-white/85 p-4">
              <p className="text-xs text-[#493748]/65">Recorded Symptoms</p>
              <p className="font-semibold text-[#493748] mt-1">
                {selectedSymptoms.length > 0 ? selectedSymptoms.join(', ') : 'None recorded'}
              </p>
            </div>
            <div className="rounded-2xl bg-white/85 p-4">
              <p className="text-xs text-[#493748]/65">Flow Level</p>
              <p className="font-semibold text-[#493748] mt-1">
                {flowLevel || 'Not recorded'}
              </p>
            </div>
          </div>

          <p className="mt-6 text-xs text-[#493748]/70 leading-relaxed">
            Disclaimer: This report contains user-recorded wellness information from the current
            browser session and is not a medical diagnosis.
          </p>
        </div>
      </div>
    </section>
  );
}

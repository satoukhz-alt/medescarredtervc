"use client";

import { useState } from "react";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL || "",
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ""
);

export default function TrackPage() {
  const [tracking, setTracking] = useState("");
  const [patient, setPatient] = useState<any>(null);
  const [language, setLanguage] = useState("fr");

  async function searchPatient() {
    const { data, error } = await supabase
      .from("patients")
      .select("*")
      .eq("tracking_number", tracking)
      .single();

    if (error) {
      alert(
        language === "fr"
          ? "Patient introuvable"
          : "لم يتم العثور على المريض"
      );
      return;
    }

    setPatient(data);
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-5xl mx-auto">

        {/* LANGUAGE */}
        <div className="flex justify-end gap-3 mb-6">
          <button
            onClick={() => setLanguage("fr")}
            className={`px-5 py-2 rounded-xl font-bold ${
              language === "fr"
                ? "bg-blue-600 text-white"
                : "bg-white text-black"
            }`}
          >
            Français
          </button>

          <button
            onClick={() => setLanguage("ar")}
            className={`px-5 py-2 rounded-xl font-bold ${
              language === "ar"
                ? "bg-blue-600 text-white"
                : "bg-white text-black"
            }`}
          >
            العربية
          </button>
        </div>

        {/* HEADER */}
        <div className="bg-gradient-to-r from-blue-700 to-cyan-500 text-white rounded-3xl p-10 shadow-2xl mb-8">
          <h1 className="text-5xl font-black mb-3">
            HomeCare
          </h1>

          <p className="text-lg opacity-90">
            {language === "fr"
              ? "Suivi des rendez-vous médicaux"
              : "متابعة المواعيد الطبية"}
          </p>
        </div>

        {/* SEARCH */}
        <div className="bg-white rounded-3xl p-6 shadow-xl">
          <div className="flex flex-col md:flex-row gap-4">
            <input
              type="text"
              placeholder={
                language === "fr"
                  ? "Numéro de suivi"
                  : "رقم التتبع"
              }
              value={tracking}
              onChange={(e) => setTracking(e.target.value)}
              className="flex-1 border-2 border-blue-200 p-4 rounded-2xl text-black outline-none focus:border-blue-500"
            />

            <button
              onClick={searchPatient}
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-2xl font-bold"
            >
              {language === "fr"
                ? "Rechercher"
                : "بحث"}
            </button>
          </div>

          {/* RESULT */}
          {patient && (
            <div className="mt-10 bg-gray-50 rounded-3xl p-8 shadow-inner border">
              <div className="space-y-8">

                <div>
                  <p className="text-gray-500 text-sm">
                    {language === "fr"
                      ? "Nom complet"
                      : "الاسم الكامل"}
                  </p>

                  <h2 className="text-4xl font-black text-black">
                    {patient.nom} {patient.prenom}
                  </h2>
                </div>

                <div>
                  <p className="text-gray-500 text-sm">
                    {language === "fr"
                      ? "Hôpital"
                      : "المستشفى"}
                  </p>

                  <h3 className="text-2xl font-bold text-black">
                    {patient.hospital}
                  </h3>
                </div>

                <div>
                  <p className="text-gray-500 text-sm">
                    {language === "fr"
                      ? "Date du rendez-vous"
                      : "موعد المريض"}
                  </p>

                  <h3 className="text-3xl font-black text-blue-600">
                    {patient.appointment_date || "--"}
                  </h3>
                </div>

                <div>
                  <p className="text-gray-500 text-sm">
                    {language === "fr"
                      ? "Numéro de suivi"
                      : "رقم التتبع"}
                  </p>

                  <h3 className="text-2xl font-bold text-cyan-600">
                    {patient.tracking_number}
                  </h3>
                </div>

                <div>
                  <p className="text-gray-500 text-sm">
                    {language === "fr"
                      ? "État"
                      : "الحالة"}
                  </p>

                  <div className="inline-block bg-green-100 text-green-700 px-5 py-2 rounded-full font-bold mt-2">
                    {language === "fr"
                      ? "En attente"
                      : "قيد المعالجة"}
                  </div>
                </div>

              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
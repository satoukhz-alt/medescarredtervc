"use client";

import { useEffect, useState } from "react";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL || "",
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ""
);

export default function HospitalDashboard() {

  const [patients, setPatients] =
    useState<any[]>([]);

  const [language, setLanguage] =
    useState("ar");

  const [search, setSearch] =
    useState("");

  useEffect(() => {

    fetchPatients();

  }, []);

  async function fetchPatients() {

    const { data, error } =
      await supabase
        .from("patients")
        .select("*")
        .order("id", {
          ascending: false,
        });

    if (!error) {

      setPatients(data || []);

    }

  }

  /* DELETE ONE PATIENT */

  async function deletePatient(
    id: number,
    imageUrl: string
  ) {

    const confirmDelete =
      window.confirm(

        language === "fr"
          ? "Supprimer ce patient ?"
          : "حذف هذا المريض؟"

      );

    if (!confirmDelete) return;

    try {

      /* DELETE IMAGE */

      if (imageUrl) {

        try {

          const url =
            new URL(imageUrl);

          const pathParts =
            url.pathname.split("/");

          const fileName =
            decodeURIComponent(
              pathParts[
                pathParts.length - 1
              ]
            );

          await supabase.storage
            .from("patients")
            .remove([fileName]);

        } catch (storageError) {

          console.log(storageError);

        }

      }

      /* DELETE PATIENT */

      const { error } =
        await supabase
          .from("patients")
          .delete()
          .eq("id", id);

      if (error) {

        alert(error.message);

      } else {

        fetchPatients();

      }

    } catch (err) {

      console.log(err);

    }

  }

  /* DELETE ALL */

  async function deleteAllPatients() {

    const confirmDelete =
      window.confirm(

        language === "fr"
          ? "Supprimer tous les patients ?"
          : "حذف جميع المرضى؟"

      );

    if (!confirmDelete) return;

    try {

      const { data } =
        await supabase
          .from("patients")
          .select("image_url");

      if (data) {

        for (const item of data) {

          if (item.image_url) {

            try {

              const url =
                new URL(
                  item.image_url
                );

              const pathParts =
                url.pathname.split("/");

              const fileName =
                decodeURIComponent(
                  pathParts[
                    pathParts.length - 1
                  ]
                );

              await supabase.storage
                .from("patients")
                .remove([
                  fileName,
                ]);

            } catch (storageError) {

              console.log(
                storageError
              );

            }

          }

        }

      }

      await supabase
        .from("patients")
        .delete()
        .neq("id", 0);

      fetchPatients();

    } catch (err) {

      console.log(err);

    }

  }

  /* UPDATE STATUS */

  async function updateStatus(
    id: number,
    status: string
  ) {

    await supabase
      .from("patients")
      .update({
        status: status,
      })
      .eq("id", id);

    fetchPatients();

  }

  /* UPDATE APPOINTMENT */

  async function updateAppointment(
    id: number,
    appointment: string
  ) {

    await supabase
      .from("patients")
      .update({
        appointment_date:
          appointment,
      })
      .eq("id", id);

    fetchPatients();

  }

  return (

    <div className="
      min-h-screen
      bg-gradient-to-br
      from-blue-100
      via-cyan-50
      to-white
      p-5
      text-black
    ">

      <div className="
        max-w-[1800px]
        mx-auto
      ">

        {/* LANGUAGE */}

        <div className="
          flex
          justify-end
          gap-3
          mb-5
        ">

          <button
            onClick={() =>
              setLanguage("fr")
            }
            className={`
              px-5
              py-2
              rounded-2xl
              font-bold
              shadow-lg

              ${
                language === "fr"
                  ? "bg-blue-700 text-white"
                  : "bg-white text-black"
              }
            `}
          >

            Français

          </button>

          <button
            onClick={() =>
              setLanguage("ar")
            }
            className={`
              px-5
              py-2
              rounded-2xl
              font-bold
              shadow-lg

              ${
                language === "ar"
                  ? "bg-cyan-600 text-white"
                  : "bg-white text-black"
              }
            `}
          >

            العربية

          </button>

        </div>

        {/* HEADER */}

        <div className="
          bg-gradient-to-r
          from-blue-700
          via-cyan-600
          to-blue-500
          rounded-[40px]
          p-10
          shadow-2xl
          text-white
          mb-8
        ">

          <h1 className="
            text-5xl
            font-black
          ">

            {
              language === "fr"
              ? "Dashboard Hôpital"
              : "لوحة تحكم المستشفى"
            }

          </h1>

          <p className="
            mt-4
            text-blue-100
            text-lg
          ">

            {
              language === "fr"
              ? "Gestion des patients"
              : "إدارة المرضى"
            }

          </p>

        </div>

        {/* TOP BAR */}

        <div className="
          flex
          flex-col
          md:flex-row
          md:items-center
          md:justify-between
          gap-5
          mb-6
        ">

          {/* SEARCH */}

          <input
            type="text"
            placeholder={
              language === "fr"
                ? "Recherche..."
                : "بحث..."
            }
            value={search}
            onChange={(e) =>
              setSearch(
                e.target.value
              )
            }
            className="
              w-full
              md:w-[400px]
              border-2
              border-cyan-200
              rounded-3xl
              px-6
              py-4
              shadow-lg
              bg-white
              text-black
            "
          />

          {/* DELETE ALL */}

          <button
            onClick={deleteAllPatients}
            className="
              bg-red-600
              hover:bg-red-700
              text-white
              px-6
              py-4
              rounded-2xl
              font-black
              shadow-xl
              transition-all
              duration-300
              hover:scale-105
            "
          >

            {
              language === "fr"
              ? "Supprimer Tous"
              : "حذف الجميع"
            }

          </button>

        </div>

        {/* TABLE */}

        <div className="
          bg-white
          rounded-[40px]
          shadow-2xl
          overflow-x-auto
          overflow-y-auto
          max-h-[75vh]
        ">

          <table className="
            w-full
            min-w-[1800px]
            text-black
            relative
          ">

            <thead className="
              sticky
              top-0
              z-20
              bg-gradient-to-r
              from-blue-700
              via-cyan-600
              to-blue-500
              text-white
            ">

              <tr>

                <th className="p-5">#</th>

                <th className="p-5">
                  {
                    language === "fr"
                    ? "Image"
                    : "الصورة"
                  }
                </th>

                <th className="p-5">
                  {
                    language === "fr"
                    ? "Nom"
                    : "اللقب"
                  }
                </th>

                <th className="p-5">
                  {
                    language === "fr"
                    ? "Prénom"
                    : "الاسم"
                  }
                </th>

                <th className="p-5">
                  {
                    language === "fr"
                    ? "Téléphone"
                    : "الهاتف"
                  }
                </th>

                <th className="p-5">
                  {
                    language === "fr"
                    ? "Résidence"
                    : "الإقامة"
                  }
                </th>

                <th className="p-5">
                  {
                    language === "fr"
                    ? "Description"
                    : "الوصف"
                  }
                </th>

                <th className="p-5">
                  {
                    language === "fr"
                    ? "Tracking"
                    : "رقم التتبع"
                  }
                </th>

                <th className="p-5">
                  {
                    language === "fr"
                    ? "Statut"
                    : "الحالة"
                  }
                </th>

                <th className="p-5">
                  {
                    language === "fr"
                    ? "Rendez-vous"
                    : "الموعد"
                  }
                </th>

                <th className="p-5">
                  {
                    language === "fr"
                    ? "Action"
                    : "التحكم"
                  }
                </th>

              </tr>

            </thead>

            <tbody>

              {patients
                .filter((patient) => {

                  const value =
                    search.toLowerCase();

                  return (

                    patient.nom
                      ?.toLowerCase()
                      .includes(value)

                    ||

                    patient.prenom
                      ?.toLowerCase()
                      .includes(value)

                    ||

                    patient.tracking_number
                      ?.toLowerCase()
                      .includes(value)

                  );

                })
                .map((patient, index) => (

                  <tr
                    key={patient.id}
                    className="
                      border-b
                      hover:bg-cyan-50
                    "
                  >

                    <td className="p-5">

                      <div className="
                        w-10
                        h-10
                        rounded-full
                        bg-cyan-100
                        text-cyan-700
                        flex
                        items-center
                        justify-center
                        font-black
                      ">

                        {index + 1}

                      </div>

                    </td>

                    {/* IMAGE */}

                    <td className="p-5">

                      {patient.image_url ? (

                        <div className="
                          bg-white
                          rounded-3xl
                          p-2
                          shadow-lg
                          border
                          border-blue-100
                          w-[120px]
                        ">

                          <img
                            src={patient.image_url}
                            alt="patient"
                            className="
                              w-full
                              h-24
                              object-cover
                              rounded-2xl
                            "
                          />

                          <a
                            href={
                              patient.image_url
                            }
                            target="_blank"
                            rel="noopener noreferrer"
                            download
                            className="
                              mt-2
                              bg-gradient-to-r
                              from-cyan-500
                              to-blue-600
                              text-white
                              py-2
                              rounded-2xl
                              text-xs
                              font-bold
                              flex
                              items-center
                              justify-center
                            "
                          >

                            {
                              language === "fr"
                              ? "Télécharger"
                              : "تحميل"
                            }

                          </a>

                        </div>

                      ) : (

                        <div className="
                          w-24
                          h-24
                          rounded-3xl
                          bg-gray-200
                          flex
                          items-center
                          justify-center
                          text-gray-600
                          text-xs
                          font-bold
                        ">

                          No Image

                        </div>

                      )}

                    </td>

                    <td className="p-5 font-bold">
                      {patient.nom}
                    </td>

                    <td className="p-5">
                      {patient.prenom}
                    </td>

                    <td className="p-5">
                      {patient.phone}
                    </td>

                    <td className="p-5">
                      {patient.residence}
                    </td>

                    <td className="p-5">

                      <div className="
                        bg-gray-100
                        p-4
                        rounded-3xl
                        w-[250px]
                        h-[120px]
                        overflow-y-auto
                        text-sm
                        text-black
                      ">

                        {
                          patient.description
                        }

                      </div>

                    </td>

                    <td className="p-5">

                      <div className="
                        bg-cyan-100
                        text-cyan-700
                        px-4
                        py-3
                        rounded-2xl
                        font-black
                        text-center
                      ">

                        {
                          patient.tracking_number
                        }

                      </div>

                    </td>

                    {/* STATUS */}

                    <td className="p-5">

                      <select
                        value={
                          patient.status ||
                          "En attente"
                        }
                        onChange={(e) =>
                          updateStatus(
                            patient.id,
                            e.target.value
                          )
                        }
                        className="
                          border-2
                          border-cyan-200
                          rounded-2xl
                          px-4
                          py-3
                          bg-white
                          text-black
                        "
                      >

                        <option value="En attente">
                          En attente
                        </option>

                        <option value="Accepté">
                          Accepté
                        </option>

                        <option value="Urgent">
                          Urgent
                        </option>

                        <option value="Terminé">
                          Terminé
                        </option>

                      </select>

                    </td>

                    {/* APPOINTMENT */}

                    <td className="p-5">

                      <input
                        type="date"
                        value={
                          patient.appointment_date ||
                          ""
                        }
                        onChange={(e) =>

                          updateAppointment(
                            patient.id,
                            e.target.value
                          )

                        }
                        className="
                          border-2
                          border-cyan-200
                          rounded-2xl
                          px-4
                          py-3
                          bg-white
                          text-black
                        "
                      />

                    </td>

                    {/* ACTION */}

                    <td className="p-5">

                      <button
                        onClick={() =>

                          deletePatient(
                            patient.id,
                            patient.image_url
                          )

                        }
                        className="
                          bg-red-500
                          hover:bg-red-700
                          text-white
                          px-5
                          py-3
                          rounded-2xl
                          font-bold
                          shadow-lg
                          transition-all
                          duration-300
                          hover:scale-105
                        "
                      >

                        {
                          language === "fr"
                          ? "Supprimer"
                          : "حذف"
                        }

                      </button>

                    </td>

                  </tr>

                ))}

            </tbody>

          </table>

        </div>

      </div>

    </div>

  );
}
"use client";

import { useState } from "react";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL || "",
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ""
);

export default function PatientPage() {

  const [language, setLanguage] =
    useState("ar");

  const [loading, setLoading] =
    useState(false);

  const [image, setImage] =
    useState<File | null>(null);

  const [formData, setFormData] =
    useState({

      nom: "",
      prenom: "",
      date_naissance: "",
      phone: "",
      residence: "",
      hospital:
        "Hôpital Hakim Saadane - Biskra",
      description: "",

    });

  function generateTracking() {

    return (
      "HC-" +
      Math.floor(
        100000 + Math.random() * 900000
      )
    );

  }

  async function handleSubmit(
    e: any
  ) {

    e.preventDefault();

    setLoading(true);

    try {

      let imageUrl = "";

      if (image) {

        const fileName =
          `${Date.now()}-${image.name}`;

        const { data, error } =
          await supabase.storage
            .from("patients")
            .upload(
              fileName,
              image,
              {
                cacheControl: "3600",
                upsert: true,
              }
            );

        if (!error && data) {

          const {
            data: publicData
          } =
            supabase.storage
              .from("patients")
              .getPublicUrl(fileName);

          imageUrl =
            publicData.publicUrl;

        }

      }

      const tracking =
        generateTracking();

      const { error } =
        await supabase
          .from("patients")
          .insert([

            {
              nom: formData.nom,
              prenom:
                formData.prenom,
              date_naissance:
                formData.date_naissance,
              phone:
                formData.phone,
              residence:
                formData.residence,
              hospital:
                formData.hospital,
              description:
                formData.description,
              tracking_number:
                tracking,
              image_url:
                imageUrl,
              status:
                "En attente",
            },

          ]);

      if (error) {

        alert(error.message);

      } else {

        alert(

          language === "fr"
            ? `Patient enregistré ✅
Tracking: ${tracking}`
            : `تم تسجيل المريض ✅
رقم التتبع: ${tracking}`

        );

        setFormData({

          nom: "",
          prenom: "",
          date_naissance: "",
          phone: "",
          residence: "",
          hospital:
            "Hôpital Hakim Saadane - Biskra",
          description: "",

        });

        setImage(null);

      }

    } catch (err) {

      console.log(err);

    }

    setLoading(false);

  }

  return (

    <div className="
      min-h-screen
      bg-gradient-to-br
      from-blue-100
      via-cyan-50
      to-white
      p-6
      text-black
    ">

      <div className="
        max-w-3xl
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
              ? "Espace Patient"
              : "فضاء المريض"
            }

          </h1>

          <p className="
            mt-4
            text-blue-100
            text-lg
          ">

            {
              language === "fr"
              ? "Enregistrement médical"
              : "تسجيل المعلومات الطبية"
            }

          </p>

        </div>

        {/* FORM */}

        <form
          onSubmit={handleSubmit}
          className="
            bg-white
            rounded-[40px]
            shadow-2xl
            p-8
            space-y-6
          "
        >

          <input
            type="text"
            required
            placeholder={
              language === "fr"
                ? "Nom"
                : "اللقب"
            }
            value={formData.nom}
            onChange={(e) =>
              setFormData({
                ...formData,
                nom: e.target.value,
              })
            }
            className="
              w-full
              border-2
              border-cyan-200
              rounded-3xl
              px-6
              py-4
              text-black
            "
          />

          <input
            type="text"
            required
            placeholder={
              language === "fr"
                ? "Prénom"
                : "الاسم"
            }
            value={formData.prenom}
            onChange={(e) =>
              setFormData({
                ...formData,
                prenom:
                  e.target.value,
              })
            }
            className="
              w-full
              border-2
              border-cyan-200
              rounded-3xl
              px-6
              py-4
              text-black
            "
          />

          <input
            type="date"
            required
            value={
              formData.date_naissance
            }
            onChange={(e) =>
              setFormData({
                ...formData,
                date_naissance:
                  e.target.value,
              })
            }
            className="
              w-full
              border-2
              border-cyan-200
              rounded-3xl
              px-6
              py-4
              text-black
            "
          />

          <input
            type="text"
            required
            placeholder={
              language === "fr"
                ? "Téléphone"
                : "رقم الهاتف"
            }
            value={formData.phone}
            onChange={(e) =>
              setFormData({
                ...formData,
                phone:
                  e.target.value,
              })
            }
            className="
              w-full
              border-2
              border-cyan-200
              rounded-3xl
              px-6
              py-4
              text-black
            "
          />

          <input
            type="text"
            required
            placeholder={
              language === "fr"
                ? "Résidence"
                : "مكان الإقامة"
            }
            value={formData.residence}
            onChange={(e) =>
              setFormData({
                ...formData,
                residence:
                  e.target.value,
              })
            }
            className="
              w-full
              border-2
              border-cyan-200
              rounded-3xl
              px-6
              py-4
              text-black
            "
          />

          <textarea
            required
            placeholder={
              language === "fr"
                ? "Description médicale"
                : "وصف الحالة"
            }
            value={
              formData.description
            }
            onChange={(e) =>
              setFormData({
                ...formData,
                description:
                  e.target.value,
              })
            }
            className="
              w-full
              h-40
              border-2
              border-cyan-200
              rounded-3xl
              px-6
              py-4
              resize-none
              text-black
            "
          />

          {/* IMAGE */}

          <div>

            <label className="
              block
              mb-3
              font-bold
            ">

              {
                language === "fr"
                ? "Image médicale"
                : "الصورة الطبية"
              }

            </label>

            <input
              type="file"
              accept="image/*"
              onChange={(e: any) =>
                setImage(
                  e.target.files[0]
                )
              }
              className="
                w-full
                border-2
                border-dashed
                border-cyan-300
                rounded-3xl
                p-5
              "
            />

          </div>

          {/* SUBMIT */}

          <button
            type="submit"
            disabled={loading}
            className="
              w-full
              bg-gradient-to-r
              from-blue-700
              via-cyan-600
              to-blue-500
              text-white
              py-5
              rounded-3xl
              text-xl
              font-black
              shadow-2xl
            "
          >

            {
              loading
              ? (
                language === "fr"
                ? "Chargement..."
                : "جاري التسجيل..."
              )
              : (
                language === "fr"
                ? "Enregistrer"
                : "تسجيل"
              )
            }

          </button>

        </form>

        {/* TRACK BUTTON */}

        <a
          href="/track"
          className="
            mt-6
            w-full
            flex
            items-center
            justify-center
            bg-gradient-to-r
            from-cyan-500
            to-blue-600
            text-white
            py-5
            rounded-3xl
            text-xl
            font-black
            shadow-2xl
            hover:scale-[1.02]
            transition-all
            duration-300
          "
        >

          {
            language === "fr"
              ? "Suivi du patient"
              : "متابعة المريض"
          }

        </a>

      </div>

    </div>

  );
}
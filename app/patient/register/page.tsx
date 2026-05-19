"use client";

import { useState } from "react";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL || "",
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ""
);

export default function RegisterPage() {

  const [language, setLanguage] = useState("ar");

  const [nom, setNom] = useState("");
  const [prenom, setPrenom] = useState("");
  const [genre, setGenre] = useState("");
  const [residence, setResidence] = useState("");
  const [hospital, setHospital] = useState("");
  const [description, setDescription] = useState("");
  const [birthdate, setBirthdate] = useState("");
  const [phone, setPhone] = useState("");

  /* MULTIPLE IMAGES */
  const [images, setImages] = useState<File[]>([]);

  async function handleSubmit() {

    let imagesUrls: string[] = [];

    if (!nom || !prenom || !hospital) {

      alert(
        language === "fr"
          ? "Veuillez remplir tous les champs"
          : "يرجى ملء جميع الحقول"
      );

      return;
    }

    const trackingNumber =
      "HC-" + Math.floor(100000 + Math.random() * 900000);

    const patientNumber = Date.now();

    /* MULTIPLE IMAGE UPLOAD */

    if (images.length > 0) {

      for (const image of images) {

        const cleanName =
          image.name.replaceAll(" ", "_");

        const fileName =
          `${Date.now()}-${cleanName}`;

        const { error: uploadError } =
          await supabase.storage
            .from("patients-images")
            .upload(fileName, image);

        if (uploadError) {

          console.log(uploadError);

          continue;
        }

        const { data } = supabase.storage
          .from("patients-images")
          .getPublicUrl(fileName);

        imagesUrls.push(data.publicUrl);
      }
    }

    /* INSERT */

    const { error } = await supabase
      .from("patients")
      .insert([
        {
          nom,
          prenom,
          genre,
          residence,
          hospital,
          description,
          birthdate,
          phone,
          image_url: imagesUrls,
          tracking_number: trackingNumber,
          patient_number: patientNumber,
          status: "En attente",
        },
      ]);

    if (error) {

      console.log(error);

      alert("Erreur");

    } else {

      alert(
        language === "fr"
          ? `Demande envoyée.\nTracking: ${trackingNumber}`
          : `تم إرسال الطلب.\nرقم التتبع: ${trackingNumber}`
      );

      setNom("");
      setPrenom("");
      setGenre("");
      setResidence("");
      setHospital("");
      setDescription("");
      setBirthdate("");
      setPhone("");
      setImages([]);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-cyan-50 to-white p-6">

      <div className="max-w-5xl mx-auto bg-white/90 backdrop-blur-xl rounded-[40px] shadow-2xl overflow-hidden border border-white">

        {/* LANGUAGE */}
        <div className="flex justify-end gap-3 p-6">

          <button
            onClick={() => setLanguage("fr")}
            className={`px-5 py-2 rounded-2xl font-bold transition-all duration-300 hover:scale-105 ${
              language === "fr"
                ? "bg-blue-700 text-white shadow-xl"
                : "bg-gray-200 text-black hover:bg-gray-300"
            }`}
          >
            Français
          </button>

          <button
            onClick={() => setLanguage("ar")}
            className={`px-5 py-2 rounded-2xl font-bold transition-all duration-300 hover:scale-105 ${
              language === "ar"
                ? "bg-cyan-600 text-white shadow-xl"
                : "bg-gray-200 text-black hover:bg-gray-300"
            }`}
          >
            العربية
          </button>

        </div>

        {/* HEADER */}
        <div className="bg-gradient-to-r from-blue-700 via-cyan-600 to-blue-500 p-12 text-white text-center relative overflow-hidden">

          <div className="absolute w-72 h-72 bg-white/10 rounded-full -top-20 -right-20"></div>

          <div className="absolute w-56 h-56 bg-white/10 rounded-full -bottom-20 -left-10"></div>

          <h1 className="text-5xl md:text-6xl font-black relative z-10">

            {language === "fr"
              ? "Nouvelle Demande"
              : "طلب جديد"}

          </h1>

          <p className="mt-5 text-blue-100 text-xl relative z-10">

            {language === "fr"
              ? "Créer une nouvelle demande médicale"
              : "إنشاء طلب طبي جديد"}

          </p>

        </div>

        {/* FORM */}
        <div className="p-10">

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            {/* NOM */}
            <input
              type="text"
              placeholder={
                language === "fr"
                  ? "Nom"
                  : "اللقب"
              }
              value={nom}
              onChange={(e) =>
                setNom(e.target.value)
              }
              className="
                border-2
                border-gray-200
                rounded-3xl
                p-5
                text-black
                focus:outline-none
                focus:border-cyan-500
                transition-all
                duration-300
                hover:shadow-lg
              "
            />

            {/* PRENOM */}
            <input
              type="text"
              placeholder={
                language === "fr"
                  ? "Prénom"
                  : "الاسم"
              }
              value={prenom}
              onChange={(e) =>
                setPrenom(e.target.value)
              }
              className="
                border-2
                border-gray-200
                rounded-3xl
                p-5
                text-black
                focus:outline-none
                focus:border-cyan-500
                transition-all
                duration-300
                hover:shadow-lg
              "
            />

            {/* GENRE */}
            <select
              value={genre}
              onChange={(e) =>
                setGenre(e.target.value)
              }
              className="
                border-2
                border-gray-200
                rounded-3xl
                p-5
                text-black
                focus:outline-none
                focus:border-cyan-500
                transition-all
                duration-300
                hover:shadow-lg
              "
            >

              <option value="">
                {language === "fr"
                  ? "Genre"
                  : "الجنس"}
              </option>

              <option value="Homme">
                {language === "fr"
                  ? "Homme"
                  : "ذكر"}
              </option>

              <option value="Femme">
                {language === "fr"
                  ? "Femme"
                  : "أنثى"}
              </option>

            </select>

            {/* RESIDENCE */}
            <input
              type="text"
              placeholder={
                language === "fr"
                  ? "Résidence"
                  : "مكان الإقامة"
              }
              value={residence}
              onChange={(e) =>
                setResidence(e.target.value)
              }
              className="
                border-2
                border-gray-200
                rounded-3xl
                p-5
                text-black
                focus:outline-none
                focus:border-cyan-500
                transition-all
                duration-300
                hover:shadow-lg
              "
            />

            {/* PHONE */}
            <input
              type="tel"
              placeholder={
                language === "fr"
                  ? "Numéro téléphone"
                  : "رقم الهاتف"
              }
              value={phone}
              onChange={(e) =>
                setPhone(e.target.value)
              }
              className="
                border-2
                border-gray-200
                rounded-3xl
                p-5
                text-black
                focus:outline-none
                focus:border-cyan-500
                transition-all
                duration-300
                hover:shadow-lg
              "
            />

            {/* HOSPITAL */}
            <select
              value={hospital}
              onChange={(e) =>
                setHospital(e.target.value)
              }
              className="
                border-2
                border-gray-200
                rounded-3xl
                p-5
                text-black
                focus:outline-none
                focus:border-cyan-500
                transition-all
                duration-300
                hover:shadow-lg
              "
            >

              <option value="">
                {language === "fr"
                  ? "Choisir hôpital"
                  : "اختر المستشفى"}
              </option>

              <option value="Hôpital Hakim Saadane - Biskra">
                Hôpital Hakim Saadane - Biskra
              </option>

            </select>

            {/* DATE */}
            <div
              className="
                border-2
                border-gray-200
                rounded-3xl
                p-5
                bg-white
                hover:shadow-lg
                transition-all
                duration-300
              "
            >

              <label className="block text-gray-500 mb-3 text-sm font-semibold">

                {language === "fr"
                  ? "Date de naissance"
                  : "تاريخ الميلاد"}

              </label>

              <input
                type="date"
                value={birthdate}
                onChange={(e) =>
                  setBirthdate(e.target.value)
                }
                className="
                  w-full
                  text-black
                  outline-none
                  bg-transparent
                "
              />

            </div>

            {/* MULTIPLE IMAGES */}
            <div className="
              border-2
              border-dashed
              border-cyan-300
              rounded-3xl
              p-5
              bg-cyan-50
              hover:bg-cyan-100
              transition-all
              duration-300
            ">

              <input
                type="file"
                multiple
                onChange={(e) => {

                  if (e.target.files) {

                    setImages(
                      Array.from(e.target.files)
                    );
                  }
                }}
                className="text-black"
              />

              <p className="text-sm text-gray-500 mt-3">

                {language === "fr"
                  ? "Vous pouvez ajouter plusieurs images"
                  : "يمكنك إضافة عدة صور"}

              </p>

            </div>

          </div>

          {/* PREVIEW */}
          {images.length > 0 && (

            <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">

              {images.map((image, index) => (

                <div
                  key={index}
                  className="relative group"
                >

                  <img
                    src={URL.createObjectURL(image)}
                    alt="preview"
                    className="
                      w-full
                      h-36
                      object-cover
                      rounded-3xl
                      shadow-xl
                      border-4
                      border-white
                      group-hover:scale-105
                      transition-all
                      duration-300
                    "
                  />

                </div>

              ))}

            </div>

          )}

          {/* DESCRIPTION */}
          <textarea
            placeholder={
              language === "fr"
                ? "Décrire l'état du patient..."
                : "وصف حالة المريض..."
            }
            value={description}
            onChange={(e) =>
              setDescription(e.target.value)
            }
            className="
              w-full
              border-2
              border-gray-200
              rounded-3xl
              p-6
              text-black
              mt-8
              h-44
              focus:outline-none
              focus:border-cyan-500
              transition-all
              duration-300
              hover:shadow-lg
            "
          />

          {/* BUTTON */}
          <button
            onClick={handleSubmit}
            className="
              w-full
              mt-10
              bg-gradient-to-r
              from-blue-600
              via-cyan-500
              to-blue-500
              text-white
              py-5
              rounded-3xl
              text-2xl
              font-black
              shadow-2xl
              hover:scale-[1.02]
              hover:shadow-cyan-300/50
              transition-all
              duration-300
            "
          >

            {language === "fr"
              ? "Envoyer la demande"
              : "إرسال الطلب"}

          </button>

        </div>

      </div>

    </div>
  );
}
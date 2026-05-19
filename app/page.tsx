"use client";

import Link from "next/link";
import { useState } from "react";

export default function HomePage() {

  const [language, setLanguage] =
    useState("ar");

  return (

    <div className="
      min-h-screen
      bg-gradient-to-br
      from-blue-100
      via-cyan-50
      to-white
      flex
      items-center
      justify-center
      p-6
    ">

      {/* LANGUAGE */}

      <div className="
        absolute
        top-6
        right-6
        flex
        gap-3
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
            transition-all
            duration-300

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
            transition-all
            duration-300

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

      {/* CARD */}

      <div className="
        w-full
        max-w-5xl
        bg-white/80
        backdrop-blur-xl
        rounded-[50px]
        shadow-2xl
        overflow-hidden
        border
        border-white
      ">

        {/* HEADER */}

        <div className="
          bg-gradient-to-r
          from-blue-700
          via-cyan-600
          to-blue-500
          text-white
          p-14
          text-center
          relative
          overflow-hidden
        ">

          <div className="
            absolute
            w-72
            h-72
            bg-white/10
            rounded-full
            -top-24
            -left-24
          "></div>

          <div className="
            absolute
            w-56
            h-56
            bg-white/10
            rounded-full
            -bottom-20
            -right-10
          "></div>

          <div className="relative z-10">

            <h1 className="
              text-5xl
              md:text-6xl
              font-black
              mb-5
            ">

              {
                language === "fr"
                ? "Plateforme Médicale"
                : "المنصة الطبية"
              }

            </h1>

            <p className="
              text-lg
              md:text-xl
              text-blue-100
            ">

              {
                language === "fr"
                ? "Choisissez votre espace"
                : "اختر نوع الدخول"
              }

            </p>

          </div>

        </div>

        {/* CONTENT */}

        <div className="
          grid
          md:grid-cols-2
          gap-8
          p-10
        ">

          {/* PATIENT */}

          <Link
            href="/patient"
            className="
              group
              bg-gradient-to-br
              from-cyan-500
              to-blue-600
              rounded-[40px]
              p-10
              text-white
              shadow-2xl
              hover:scale-[1.03]
              transition-all
              duration-500
              relative
              overflow-hidden
            "
          >

            <div className="
              absolute
              w-56
              h-56
              bg-white/10
              rounded-full
              -top-16
              -right-16
            "></div>

            <div className="relative z-10">

              <div className="
                text-6xl
                mb-6
                group-hover:scale-110
                transition-all
                duration-500
              ">
                🧑‍⚕️
              </div>

              <h2 className="
                text-3xl
                font-black
                mb-4
              ">

                {
                  language === "fr"
                  ? "Espace Patient"
                  : "فضاء المريض"
                }

              </h2>

              <p className="
                text-cyan-100
                leading-8
                text-lg
              ">

                {
                  language === "fr"
                  ? "Enregistrer votre dossier médical et suivre votre demande"
                  : "تسجيل الملف الطبي وتتبع حالة المريض"
                }

              </p>

            </div>

          </Link>

          {/* HOSPITAL */}

          <Link
            href="/login"
            className="
              group
              bg-gradient-to-br
              from-blue-700
              to-cyan-600
              rounded-[40px]
              p-10
              text-white
              shadow-2xl
              hover:scale-[1.03]
              transition-all
              duration-500
              relative
              overflow-hidden
            "
          >

            <div className="
              absolute
              w-56
              h-56
              bg-white/10
              rounded-full
              -bottom-16
              -left-16
            "></div>

            <div className="relative z-10">

              <div className="
                text-6xl
                mb-6
                group-hover:scale-110
                transition-all
                duration-500
              ">
                🏥
              </div>

              <h2 className="
                text-3xl
                font-black
                mb-4
              ">

                {
                  language === "fr"
                  ? "Espace Hôpital"
                  : "فضاء المستشفى"
                }

              </h2>

              <p className="
                text-blue-100
                leading-8
                text-lg
              ">

                {
                  language === "fr"
                  ? "Gestion des patients et des rendez-vous"
                  : "إدارة المرضى والمواعيد والحالات الطبية"
                }

              </p>

            </div>

          </Link>

        </div>

      </div>

    </div>

  );
}
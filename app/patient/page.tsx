"use client";

import Link from "next/link";

export default function PatientSpace() {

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

      <div className="
        w-full
        max-w-4xl
        grid
        md:grid-cols-2
        gap-8
      ">

        {/* REGISTER */}

        <Link
          href="/patient/register"
          className="
            bg-white
            rounded-[40px]
            shadow-2xl
            p-10
            hover:scale-105
            transition-all
            duration-300
            border-4
            border-blue-100
          "
        >

          <div className="
            text-6xl
            mb-6
          ">

            🏥

          </div>

          <h1 className="
            text-4xl
            font-black
            text-blue-700
            mb-4
          ">

            تسجيل مريض

          </h1>

          <p className="
            text-gray-600
            text-lg
          ">

            إنشاء ملف طبي جديد
            وإرسال المعلومات
            إلى المستشفى

          </p>

        </Link>

        {/* TRACK */}

        <Link
          href="/track"
          className="
            bg-white
            rounded-[40px]
            shadow-2xl
            p-10
            hover:scale-105
            transition-all
            duration-300
            border-4
            border-cyan-100
          "
        >

          <div className="
            text-6xl
            mb-6
          ">

            📄

          </div>

          <h1 className="
            text-4xl
            font-black
            text-cyan-700
            mb-4
          ">

            تتبع الملف

          </h1>

          <p className="
            text-gray-600
            text-lg
          ">

            متابعة حالة المريض
            وموعده الطبي
            باستعمال رقم التتبع

          </p>

        </Link>

      </div>

    </div>

  );

}
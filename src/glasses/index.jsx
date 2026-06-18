import React, { useState } from "react";
import dataGlasses from "../../dataGlasses.json";
import Panel from "./panel.jsx";

export default function Index() {
  const [selected, setSelected] = useState(dataGlasses[0]);

  return (
    <div
      className="relative min-h-screen bg-cover bg-center"
      style={{ backgroundImage: "url('/glassesImage/background.jpg')" }}
    >
      {/* Header — thanh tối chỉ phủ header, không phủ toàn trang */}
      <div className="bg-black/55 backdrop-blur-[1px] text-center py-4">
        <h1 className="text-white text-xl font-semibold tracking-[0.25em]">
          TRY GLASSES APP ONLINE
        </h1>
      </div>

      {/* Nội dung chính */}
      <div className="relative z-10 flex flex-col items-center">
        {/* 2 ảnh model */}
        <div className="flex justify-center gap-10 mt-8">
          {/* Model trái */}
          <div className="relative w-52">
            <img
              src="/glassesImage/model.jpg"
              alt="model"
              className="w-full object-cover"
            />

            {/* === DIV để thay kính bằng hình ảnh === */}
            <div className="absolute top-[28%] left-0 w-full flex justify-center pointer-events-none">
              <img
                src={selected.url}
                alt={selected.name}
                className="w-3/5 object-contain opacity-75 -translate-y-[10px]"
              />
            </div>

            {/* Card thông tin kính đang chọn */}
            <div className="absolute bottom-0 left-0 bg-white/90 p-3 w-full">
              <p className="text-orange-500 font-bold text-sm uppercase">
                {selected.name}
              </p>
              <p className="text-gray-600 text-xs mt-1 line-clamp-3">
                {selected.desc}
              </p>
            </div>
          </div>

          {/* Model phải */}
          <div className="w-52">
            <img
              src="/glassesImage/model.jpg"
              alt="model"
              className="w-full object-cover"
            />
          </div>
        </div>

        {/* Panel chọn kính */}
        <div className="mt-6 pb-10">
          <Panel
            data={dataGlasses}
            selected={selected}
            onSelect={setSelected}
          />
        </div>
      </div>
    </div>
  );
}

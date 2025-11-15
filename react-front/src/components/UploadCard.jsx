import React from "react";
import { Card } from "./ui/card";

export const UploadCard = ({ file, handleUpload }) => {
  return (
    <div className="flex justify-center w-full mt-8">
      <Card
        className="h-64 w-80 border-2 border-dashed border-gray-300 hover:border-indigo-400 cursor-pointer transition"
        onClick={() => document.getElementById("personInput").click()} // 클릭 시 숨겨진 input 실행
      >
        {file ? (
          <img
            src={URL.createObjectURL(file)}
            alt="person"
            className="h-full w-full object-cover rounded-xl"
          />
        ) : (
          <div className="flex flex-col items-center justify-center h-full">
            <span className="text-gray-500 font-semibold">사람 이미지 업로드</span>
            <span className="text-sm text-gray-400 mt-2">클릭하여 파일 선택</span>
          </div>
        )}
        <input
          id="personInput"
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleUpload}
        />
      </Card>
    </div>
  );
};
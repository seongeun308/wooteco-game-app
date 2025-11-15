import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function Home() {
  const [personImage, setPersonImage] = useState(null);

  const handleUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setPersonImage(file);
  };

  const handleSubmit = () => {
    if (!personImage) {
      alert("이미지를 업로드해주세요!");
      return;
    }
    // TODO: 백엔드로 전송
    console.log("업로드 이미지:", personImage);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <header className="w-full py-6 px-8 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-indigo-600">내가 우테코 될 상인가</h1>
      </header>

      {/* Main */}
      <main className="flex flex-col items-center text-center mt-10 px-4">
        <h2 className="text-4xl font-bold mb-4 text-gray-800">
          우테코 유사도 분석
        </h2>
        <p className="text-gray-600 mb-10">
          이미지를 업로드하면 우테코와의 유사도를 계산해드립니다.
        </p>

        {/* Upload Section */}
        <div className="flex justify-center w-full mt-8">
          <Card className="h-64 w-80 border-2 border-dashed border-gray-300 hover:border-indigo-400 cursor-pointer transition">
            {personImage ? (
              <img
                src={URL.createObjectURL(personImage)}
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
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleUpload}
            />
          </Card>
        </div>

        {/* Submit Button */}
        <div className="mt-10">
          <Button onClick={handleSubmit}>유사도 분석하기</Button>
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-auto py-6 text-center text-gray-400">
        © 2025 Wooteco Game App
      </footer>
    </div>
  );
}
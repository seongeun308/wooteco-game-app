import React from "react";
import { Button } from "@/components/ui/button";
import { UploadCard } from "@/components/UploadCard";
import { useUpload } from "@/hooks/useUpload";
import { uploadImage } from "@/api/upload";
import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { SimilarityContext } from "@/contexts/SimilarityContext";

export default function Home() {
  const { personImage, handleUpload } = useUpload();
  const navigate = useNavigate();
  const { setResult } = useContext(SimilarityContext);

  const handleSubmit = async () => {
    if (!personImage) {
      alert("이미지를 업로드해주세요!");
      return;
    }

    try {
      const result = await uploadImage(personImage);
      
      console.log("서버 응답:", result);

      setResult({
        userImage: URL.createObjectURL(personImage),
        similarity: result.percent,
        baseImage: result.baseImage,
      });

      navigate("/similarity");
      
    } catch (err) {
      console.error(err);
      alert("업로드 실패");
    }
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
        <UploadCard file={personImage} handleUpload={handleUpload} />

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
import { useLocation, useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useContext } from "react";
import { SimilarityContext } from "@/contexts/SimilarityContext";

export default function Similarity() {
  const navigate = useNavigate();

  const { result } = useContext(SimilarityContext);

  if (!result) {
    return (
      <div className="flex items-center justify-center h-screen text-gray-500">
        잘못된 접근입니다. 홈으로 이동해주세요.
      </div>
    );
  }

  const { userImage, similarity, baseImage } = result;

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 px-4">
      <Card className="max-w-xl w-full shadow-xl rounded-2xl">
        <CardHeader>
          <CardTitle className="text-center text-2xl font-bold">
            유사도 분석 결과
          </CardTitle>
        </CardHeader>

        <CardContent>
          {/* 이미지 영역 */}
          <div className="flex justify-center gap-6 mb-6">
            <div className="w-40 h-40 overflow-hidden rounded-xl border bg-white">
              <img
                src={userImage}
                alt="사용자 이미지"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="w-40 h-40 overflow-hidden rounded-xl border bg-white">
              <img
                src={`${import.meta.env.VITE_API_BASE_URL}${baseImage}`}
                alt="우테코 이미지"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* 유사도 퍼센트 */}
          <div className="text-center mb-6">
            <p className="text-lg text-gray-600">유사도</p>
            <p className="text-4xl font-bold text-blue-600">
              {similarity}%
            </p>
          </div>

          {/* 버튼 */}
          <div className="flex justify-center gap-4">
            <Button
              onClick={() => navigate("/")}
              className="px-6 py-2 rounded-lg"
            >
              다시 분석하기
            </Button>

            <Button
              variant="outline"
              onClick={() => navigate("/")}
              className="px-6 py-2 rounded-lg"
            >
              홈으로
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
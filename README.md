# 내가 우테코가 될 상인가
#### 부제: 우테코 이미지 유사도 앱

## 프로젝트 개요
이 프로젝트는 **사용자 사진과 우테코 캐릭터 이미지 간 유사도**를 계산해, 퍼센트로 시각화하는 간단한 웹 애플리케이션입니다.
- FE: CSR
- BE: Kotlin + DDD 기반 API 서버

## 기능
1. 이미지 업로드
2. 유사도 계산 (퍼센트)

## 기술 스택
- Kotlin
- Spring Boot 3.5.7
- CLIP / OpenCLIP (Python)
- React/Vue
- Gradle

## 사용 방법
1. FE에 사용자 사진 선택
2. 업로드 후 "시작" 버튼 클릭
3. 백엔드 api 호출 -> 퍼센트 결과 반환
4. 화면에 결과 표시

## 프로젝트 구조
Controller (REST API)  
└─ Application Service  
└─ Domain Service (Similarity 계산)  
└─ Domain Model / VO (Image, Embedding)

## 향후 업데이트 계획
- [ ] AI 프로름트를 활용해 이미지 유사도에 대한 설명 추가
- [ ] 우테코 유형 검사 도메인 추가

## 기록
https://velog.io/@makehelloworld/series/우테코-오픈-미션

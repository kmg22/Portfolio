import api from "./images/wadadak-api.webp";
import feature from "./images/tikitak-branch-104.png";
import release from "./images/tikitak-branch-105.png";
import grafana from "./images/tikitak-grafana.webp";
import discord from "./images/tikitak-discord-alert.webp";
import terraform from "./images/tikitak-terraform-runs.png";

const screenshots = {
  api: {
    src: api,
    width: 1180,
    height: 1032,
    caption: "Notion · API 설계서",
    alt: "방 조회, 회원과 비회원 인증, 응모 및 티켓 확정 기능의 HTTP 메서드와 요청 경로를 정리한 API 설계서",
  },
  feature: {
    src: feature,
    width: 1020,
    height: 147,
    caption: "기능 병합 · feat → develop",
    alt: "기능 브랜치의 변경 사항을 develop 브랜치에 병합한 GitHub 화면",
  },
  release: {
    src: release,
    width: 1020,
    height: 147,
    caption: "배포 · develop → main",
    alt: "배포할 변경 사항을 develop에서 main으로 병합한 GitHub 화면",
  },
  grafana: {
    src: grafana,
    width: 988,
    height: 1400,
    zoom: "original",
    caption: "Grafana · API 모니터링",
    alt: "최근 6시간 동안의 Tikitak API 요청량, 오류율, 경로별 응답 시간과 CPU 사용률을 보여 주는 Grafana 대시보드",
  },
  discord: {
    src: discord,
    width: 586,
    height: 692,
    caption: "Discord · 장애 초기 분석 알림",
    alt: "관측 사실과 추정 원인, 권장 점검 항목을 구분해 전달한 Discord 장애 분석 알림",
  },
  terraform: {
    src: terraform,
    width: 1592,
    height: 838,
    zoom: "original",
    caption: "Terraform 실행 이력",
    alt: "GitHub 커밋별 변경 계획과 실행 이력을 확인할 수 있는 Terraform 워크스페이스",
  },
};

export default screenshots;

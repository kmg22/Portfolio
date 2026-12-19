import { Arrow, TechIcon } from "../Icons";
import Screenshot from "../records/Screenshot";
import comparisonScreen from "./lge-comparison.png";
import architecture from "./lge-architecture.webp";
import "./LgElectronics.css";

function HybridArchitecture() {
  return (
    <section id="lge-architecture" className="chapter">
      <div className="illustrated">
        <div>
          <h3>서비스 아키텍처</h3>
          <p>온프레미스와 AWS를 결합한 하이브리드 인프라로 클라우드 단독 운영 대비 <strong>월 비용을 약 30% 줄였습니다.</strong></p>
          <p>Jenkins와 Argo CD는 N100 홈서버에, 사용자 요청을 처리하는 Spring Boot API는 AWS EC2의 k3s에 배치했습니다.</p>
          <p>두 환경을 물리적으로 분리해 빌드 작업이 API 서버의 CPU와 메모리를 점유하지 않도록 했습니다. 배포 도구에 장애가 생겨도 실행 중인 서비스는 요청을 계속 처리할 수 있습니다.</p>
        </div>
        <Screenshot
          src={architecture}
          width={1720}
          height={796}
          caption="하이브리드 인프라 · 홈서버와 AWS의 역할 분리"
          alt="홈서버의 Jenkins가 이미지를 빌드해 Harbor에 저장하고, Argo CD가 AWS EC2의 k3s에 배포하는 구조. Spring Boot API는 MariaDB와 Gemini API를 사용합니다."
        />
      </div>
      <dl className="record-points deployment-steps">
        <div>
          <dt>GitOps</dt>
          <dd>GitHub Actions와 Argo CD를 연동해 배포 설정을 Git에서 관리하고, 설정 변경을 k3s에 자동으로 반영했습니다.</dd>
        </div>
        <div>
          <dt>Blue/Green</dt>
          <dd>새 버전의 준비 상태를 확인한 뒤 트래픽을 전환하고, 전환 직후 검증에 실패하면 이전 버전으로 복귀하도록 구성했습니다. 두 버전이 계속 자원을 점유하지 않도록 새 버전이 안정화된 후 이전 컨테이너를 종료했습니다.</dd>
        </div>
      </dl>
    </section>
  );
}

function SummaryApi() {
  return (
    <section id="lge-summary" className="chapter">
      <h3>AI 요약 API 분리와 장애 대응</h3>
      <p>
        <span>Gemini 응답이 지연되면 제품 정보와 구매 후기까지 늦게 표시되는 문제를 확인하고, AI 요약을 별도 API로 분리했습니다.</span>
        <span>요약 생성이 늦어지거나 실패해도 가격과 사양, 구매 후기 원문은 바로 확인할 수 있도록 했습니다.</span>
      </p>
      <div className="summary-strategies">
        <div>
          <h4>항목별 평점 기반 Fallback</h4>
          <p>Gemini 호출에 실패하면 용량·디자인·성능·소음 평점을 기준으로 대체 문구를 제공합니다. 상대적으로 평점이 높은 항목은 장점으로, 낮은 항목은 구매 전 확인할 사항으로 안내합니다.</p>
        </div>
        <div>
          <h4>TTL 캐시와 동시 요청 제어</h4>
          <p>요약 결과에 만료 시간(TTL)을 설정하고, 캐시가 만료된 직후 요청이 몰리면 키별로 잠금을 겁니다. 대기하던 요청은 캐시를 다시 확인해 앞서 생성된 요약을 재사용합니다.</p>
        </div>
      </div>
    </section>
  );
}

function CustomerResearch() {
  return (
    <section id="lge-research" className="chapter">
      <h3>고객 관점의 문제 정의</h3>
      <p>
        <span>기획 담당자와 협업하며 사용자의 관점에서 문제를 정의하는 과정을 배웠습니다.</span>
        <span>LG전자 매장을 직접 찾아 인터뷰를 진행하고, 고객이 제품을 비교할 때 어떤 정보가 필요한지 정리했습니다.</span>
      </p>
      <ol className="customer-insights" aria-label="매장 인터뷰 분석">
        <li>
          <small lang="en">01. Persona</small>
          <b>제품을 꼼꼼히 비교하는 자취 준비생</b>
          <span>여러 제품의 사양과 구매 후기를 확인한 뒤 구매 결정</span>
        </li>
        <li>
          <small lang="en">02. Pain Point</small>
          <b>방대한 정보로 인한 탐색 피로</b>
          <span>제품별 특징과 수많은 후기에서 구매에 필요한 정보만 추리기 어려움</span>
        </li>
        <li>
          <small lang="en">03. Needs</small>
          <b>핵심 정보를 한눈에 비교</b>
          <span>제품별 주요 사양과 구매자가 꼽은 장점, 구매 전 주의점을 빠르게 파악</span>
        </li>
      </ol>
      <div className="illustrated comparison-design">
        <Screenshot
          src={comparisonScreen}
          width={1080}
          height={592}
          zoom="original"
          caption="LG닷컴 제품 비교 프로토타입 · 기능 요약과 후기 요약"
          alt="냉장고 세 제품의 가격 아래에서 기능 요약과 후기 요약을 전환하고 선택한 제품의 공통점과 차이점을 비교하는 화면"
        />
        <div>
          <h4>직군 간 소통 채널 확대</h4>
          <p>기획자, 디자이너, 프론트엔드 개발자와 같은 화면을 보며 의견을 나눌 수 있도록 Figma를 익혔습니다.</p>
          <p>와이어프레임을 함께 검토하며 제품 탐색 흐름을 확인하고, 화면별로 필요한 API 응답 항목을 조율했습니다.</p>
        </div>
      </div>
    </section>
  );
}

export default function LgElectronics() {
  return (
    <>
      <div className="resources" role="group" aria-label="LG전자 프로젝트 관련 링크">
        <a href="https://github.com/kusitms-lge-com/kusitms-lge-be" target="_blank" rel="noopener noreferrer"><TechIcon name="github" />GitHub <Arrow external /></a>
      </div>
      <HybridArchitecture />
      <CustomerResearch />
      <SummaryApi />
    </>
  );
}

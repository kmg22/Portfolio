import Screenshot from "./Screenshot";
import screenshots from "./screenshots";
import "./DevelopmentRecords.css";

function Record({ id, category, title, illustrated, children }) {
  return (
    <details id={id}>
      <summary>
        <small>{category}</small>
        <span>{title}</span>
      </summary>
      <div className={illustrated ? "record-body illustrated" : "record-body"}>
        {children}
      </div>
    </details>
  );
}

export default function DevelopmentRecords() {
  return (
    <section id="archive" className="rail block" aria-labelledby="archive-title">
      <h2 id="archive-title">개발 방식</h2>
      <Record id="spec" category="API 명세" title="공통 요청·응답 규칙 수립" illustrated>
        <div>
          <p>요청 항목별로 자료형과 필수 여부를 명시하고, 성공·오류 응답 형식을 통일했습니다. 프론트엔드에서는 화면마다 응답 처리 로직을 새로 작성할 필요 없이 공통 로직을 재사용할 수 있습니다.</p>
          <p>Notion의 API 명세서에는 담당자와 작업 현황을 함께 기록하여, 프론트엔드 팀이 연동 가능한 API를 한눈에 파악하고 작업 순서를 정할 수 있도록 했습니다.</p>
        </div>
        <Screenshot {...screenshots.api} />
      </Record>

      <Record id="git" category="Git" title="브랜치 전략 및 이슈 관리">
        <p>기능 브랜치는 <code>feat/#이슈번호-작업명</code> 형식으로 관리합니다. 리뷰어가 작업 배경과 변경 범위를 바로 확인할 수 있도록 PR에도 같은 이슈를 연결했습니다.</p>
        <p>기능별 코드 리뷰를 마치면 <code>develop</code>에 병합합니다. 여러 기능을 함께 배포할 때는 <code>main</code>에 반영하기 전 별도 PR에서 배포 범위를 한 번 더 검토합니다.</p>
        <div className="proof-pair">
          <Screenshot {...screenshots.feature} />
          <Screenshot {...screenshots.release} />
        </div>
      </Record>

      <Record id="incident" category="장애 대응" title="AI 기반 장애 분석 및 Discord 알림">
        <p>신속한 초기 대응을 위해 장애 분석 AI 에이전트를 도입했습니다. 에이전트가 장애 시점의 로그와 지표를 분석해 원인 후보와 우선 점검 항목을 Discord로 전달하면, 운영 담당자는 알림을 받는 즉시 점검을 시작할 수 있습니다.</p>
        <dl className="record-points">
          <div>
            <dt>비동기 처리</dt>
            <dd>Alertmanager가 보낸 알림을 RabbitMQ에 넣으면 별도 워커가 분석을 진행합니다. 분석이 끝날 때까지 기다리지 않고 다음 알림을 수신할 수 있는 구조입니다.</dd>
          </div>
          <div>
            <dt>권한 제한</dt>
            <dd>잘못된 추론이 운영 환경 변경으로 이어지지 않도록 AI 에이전트의 권한을 조회로 제한했습니다. 복구 여부는 담당자가 판단할 수 있게 알림에서 관측 사실과 추정 원인을 구분합니다.</dd>
          </div>
        </dl>
        <div className="proof-pair">
          <Screenshot {...screenshots.grafana} />
          <Screenshot {...screenshots.discord} />
        </div>
      </Record>

      <Record id="terraform" category="인프라 관리" title="Terraform 기반 IaC 및 변경 이력 추적">
        <p>Cloudflare의 DNS 레코드와 R2 버킷을 Terraform 코드로 정의해 동일한 구성을 재현할 수 있도록 했습니다. 인프라 설정은 Git으로 버전 관리하며, 커밋별 변경 내용과 Terraform 실행 이력을 대조해 어떤 변경이 언제 적용됐는지 확인합니다.</p>
        <Screenshot {...screenshots.terraform} />
      </Record>

      <Record id="upload-tests" category="테스트" title="Fixture를 활용한 테스트 데이터 관리">
        <p>학부연구생 때 Fuzzing을 연구한 경험을 바탕으로 API 테스트에 경곗값과 잘못된 입력을 포함했습니다.<br />테스트 케이스가 늘면서 반복되는 객체 생성 코드는 Fixture로 분리해 재사용했습니다.</p>
        <dl className="record-points">
          <div><dt>재사용성</dt><dd>객체 생성 로직과 기본값을 Fixture로 분리해 테스트 간 중복 최소화</dd></div>
          <div><dt>가독성</dt><dd>테스트의 입력 조건과 기대 결과가 한눈에 보이도록 준비 코드 간소화</dd></div>
          <div><dt>유지보수성</dt><dd>필수 필드 변경 시 수정 범위를 줄이도록 객체 생성 규칙을 한곳에서 관리</dd></div>
        </dl>
      </Record>
    </section>
  );
}

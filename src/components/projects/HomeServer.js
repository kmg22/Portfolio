import { Arrow, TechIcon } from "../Icons";
import openLinkedDetails from "../openLinkedDetails";
import "./HomeServer.css";

function RequestRoutes() {
  return (
    <figure className="proxy-routes" aria-label="포트 충돌 해결 후의 요청 경로">
      <div>
        <b>Nginx Proxy Manager</b>
        <small>외부 요청 · 80 / 443</small>
      </div>
      <ul>
        <li><b>기존 서비스</b></li>
        <li><span>NodePort</span><span>Traefik</span><b>k3s 서비스</b></li>
      </ul>
    </figure>
  );
}

function PortConflict() {
  return (
    <section className="chapter" id="proxy-routing">
      <h3>k3s 도입 후 80·443 포트 충돌 해결</h3>
      <p>
        <span>컨테이너가 비정상적으로 종료돼도 자동으로 복구되는 환경을 구축하고자 k3s를 도입했습니다.</span>
        <span>설치 직후 백엔드는 내부 요청에 정상적으로 응답했지만, 외부에서는 기존 서비스에 접속할 수 없었습니다.</span>
      </p>
      <dl className="record-points">
        <div>
          <dt>원인 분석</dt>
          <dd>
            <ol className="port-trace">
              <li><b>백엔드 직접 호출</b><span>정상 응답</span></li>
              <li><b>프록시 로그 확인</b><span>외부 요청 기록 없음</span></li>
              <li><b>HTTPS 인증서 대조</b><span>설정값과 불일치</span></li>
              <li><b>포트 점유 확인</b><span>80·443 포트 충돌</span></li>
            </ol>
          </dd>
        </div>
        <div>
          <dt>경로 분리</dt>
          <dd>
            <span>k3s와 함께 설치된 Traefik이 기존 프록시인 Nginx&nbsp;Proxy&nbsp;Manager와 같은 포트를 사용하고 있었습니다.</span>
            <span>외부 요청은 기존 프록시에서 받고, k3s 서비스 요청만 NodePort를 통해 Traefik으로 전달해 Ingress 규칙을 유지했습니다.</span>
          </dd>
        </div>
        <div>
          <dt>복구 확인</dt>
          <dd>외부에서 다시 접속해 기존 인증서가 반환되고 프록시 로그에 요청이 기록되는 것을 확인했습니다.</dd>
        </div>
      </dl>
      <RequestRoutes />
    </section>
  );
}

function MonitorNode({ icon, name, description }) {
  return (
    <li>
      <b><TechIcon name={icon} />{name}</b>
      <small>{description}</small>
    </li>
  );
}

function MonitoringFlow() {
  return (
    <figure className="monitor-map" aria-label="내부 장애 분석과 외부 접속 장애 알림 경로">
      <div className="monitor-internal">
        <h4>내부 지표 감지와 초기 분석</h4>
        <ol className="monitor-analysis">
          <MonitorNode icon="prometheus" name="Prometheus" description="지표 수집" />
          <MonitorNode icon="bell" name="Alertmanager" description="Webhook 전송" />
          <MonitorNode icon="inbox" name="이벤트 수신부" description="분석 작업 발행" />
          <MonitorNode icon="rabbitmq" name="RabbitMQ" description="작업 대기열" />
          <MonitorNode icon="agent" name="AI 에이전트" description="조회 전용 도구 호출" />
          <MonitorNode icon="discord" name="Discord" description="분석 결과 공유" />
        </ol>
      </div>
      <div className="monitor-external">
        <div>
          <h4>외부 접속 점검</h4>
          <p>홈서버가 멈춰도 장애를 감지할 수 있도록 외부에서 접속을 시도합니다.</p>
        </div>
        <ol>
          <MonitorNode icon="uptime" name="Uptime 점검" description="서비스 접속 확인" />
          <MonitorNode icon="discord" name="Discord" description="접속 실패 알림" />
        </ol>
      </div>
    </figure>
  );
}

export default function HomeServer() {
  return (
    <>
      <PortConflict />
      <section className="chapter" id="monitoring">
        <h3>장애 감지와 초기 분석 자동화</h3>
        <p>
          <span>장애 알림을 받으면 AI 에이전트가 컨테이너 상태와 로그, 지표를 점검합니다.</span>
          <span>운영자는 Discord에서 원인 후보와 우선 점검 항목을 바로 확인할 수 있습니다.</span>
        </p>
        <MonitoringFlow />
        <div className="resources">
          <a href="#incident" onClick={openLinkedDetails}>개발 방식에서 장애 대응 보기 <Arrow /></a>
        </div>
      </section>
    </>
  );
}

import { Arrow, TechIcon } from "../Icons";
import Screenshot from "../records/Screenshot";
import upload from "./tikitak-upload.webp";
import "./Tikitak.css";

function Resources() {
  return (
    <div className="resources" role="group" aria-label="Tikitak 관련 링크">
      <a href="https://github.com/Team-Tikitak/Tikitak-BE" target="_blank" rel="noopener noreferrer"><TechIcon name="github" />GitHub <Arrow external /></a>
      <a href="https://tikitak.space/" target="_blank" rel="noopener noreferrer">서비스 소개 <Arrow external /></a>
    </div>
  );
}

function Architecture() {
  return (
    <section id="architecture" className="chapter illustrated">
      <div>
        <h3>서비스 아키텍처</h3>
        <p><strong>실사용자 100명</strong> 규모의 서비스를 <strong>1년 이상 운영</strong>할 수 있도록 아키텍처를 설계했습니다.</p>
        <p>컴퓨팅 비용을 줄이기 위해 API 서버는 홈서버에서 운영하고, 디스크 장애로 사용자 데이터가 유실되지 않도록 데이터베이스는 Supabase의 PostgreSQL로 분리했습니다.</p>
        <p>앱에서 Presigned&nbsp;URL로 사진 원본을 Cloudflare&nbsp;R2에 직접 업로드해 홈서버의 대역폭 사용량을 줄였습니다.
          <span>API 서버는 URL을 발급하고 업로드된 파일의 크기와 형식을 검증합니다.</span></p>
      </div>
      <figure className="blueprint">
        <div className="map" role="img" aria-label="앱의 요청은 Cloudflare Tunnel과 Nginx를 거쳐 홈서버의 Spring Boot API 서버로 전달됩니다. API 서버는 Supabase의 PostgreSQL에서 회원, 팀, 장소, 알림 등 서비스 데이터를 조회하고 저장합니다. 앱은 API 서버가 발급한 Presigned URL로 사진 원본을 Cloudflare R2에 직접 업로드하고, API 서버는 파일의 크기와 형식을 검증합니다. GitHub Actions가 빌드한 컨테이너 이미지를 GHCR에 저장하면 Komodo가 Docker Compose로 홈서버에 배포합니다. 새 버전을 검증한 뒤 Nginx에서 트래픽을 전환합니다.">
          <div className="unit mobile">
            <div className="pair"><TechIcon name="apple" /><TechIcon name="android" /></div>
            <div><b>Tikitak 앱</b><small>iOS · Android</small></div>
          </div>
          <div className="pipe internet"><small><TechIcon name="cloudflare" />Cloudflare <br />Tunnel</small><span></span></div>
          <div className="unit host">
            <b>홈서버</b>
            <div><TechIcon name="nginx" />Nginx</div>
            <div><TechIcon name="springboot" />Spring Boot</div>
            <div><TechIcon name="redis" />Redis</div>
          </div>
          <div className="pipe store"><small>조회·저장</small><span></span></div>
          <div className="unit postgres">
            <TechIcon name="postgresql" />
            <div><b>PostgreSQL</b><small><TechIcon name="supabase" />Supabase</small></div>
          </div>
          <div className="trace direct"><small>사진 직접 업로드</small></div>
          <div className="trace verify"><small>파일 검증</small></div>
          <div className="unit r2"><TechIcon name="cloudflare" /><div><b>Cloudflare R2</b><small>사진 원본</small></div></div>
          <ol className="release">
            <li><TechIcon name="githubactions" /><b>GitHub Actions</b><small>이미지 빌드</small></li>
            <li><TechIcon name="github" /><b>GHCR</b><small>이미지 저장</small></li>
            <li><TechIcon name="komodo" /><b>Komodo</b><small>Docker Compose 배포</small></li>
          </ol>
          <div className="rollout"><small>검증 후 트래픽 전환</small></div>
        </div>
      </figure>
    </section>
  );
}

function PhotoConsistency() {
  return (
    <section id="consistency" className="chapter">
      <div className="illustrated">
        <div>
          <h3>사진 업로드와 DB·R2 데이터 정합성</h3>
          <p>사진 업로드와 피드 저장 시점이 달라 사용하지 않는 파일이 남거나, 검증이 끝나지 않은 사진이 피드에 연결될 수 있습니다.</p>
          <p>사진별로 상태를 관리해 검증을 마친 작성자 본인의 사진만 피드에 연결하고, 미사용 사진은 별도 배치로 정리했습니다.</p>
        </div>
        <Screenshot
          src={upload}
          width={1920}
          height={1080}
          caption="Tikitak · 사진 업로드부터 피드 조회까지"
          alt="Tikitak 지도에서 사진을 추가하고, 업로드 검증을 거쳐 피드를 작성하고 조회하는 앱 화면 네 장"
        />
      </div>
      <ol className="life" aria-label="사진 상태 변화">
        <li><code>PENDING</code><span>업로드 URL 발급</span></li>
        <li><code>UPLOADED</code><span>R2 파일 검증</span></li>
        <li><code>USED</code><span>피드 연결</span></li>
        <li><code>DELETED</code><span>삭제 대상 지정</span></li>
      </ol>
      <details id="outbox">
        <summary>Outbox를 이용한 파일 삭제와 재시도</summary>
        <p>DB 삭제와 R2 삭제는 한 트랜잭션으로 묶을&nbsp;수&nbsp;없어, 삭제할 파일을 Outbox에 기록하고 실제 삭제는 커밋한&nbsp;뒤에 처리했습니다.</p>
        <table className="steps" aria-label="피드 삭제와 R2 파일 정리 일정">
          <thead>
            <tr><th scope="col">시점</th><th scope="col">처리</th></tr>
          </thead>
          <tbody>
            <tr><th scope="row">삭제 요청</th><td>피드를 즉시 숨기고 연결된 사진을 삭제 대상으로 표시합니다.</td></tr>
            <tr><th scope="row">7일 후</th><td>정리 배치가 같은 트랜잭션에서 R2 객체 키를 Outbox에 기록하고 피드와 사진 정보를 삭제합니다. 커밋&nbsp;후 R2&nbsp;파일을 삭제합니다.</td></tr>
            <tr><th scope="row">30분마다</th><td>미처리·실패 건을 재시도합니다. 파일이 이미 없으면 성공으로 처리하고, 실패가 5회 누적되면 자동 재시도를 중단하고 마지막 오류를 남깁니다.</td></tr>
          </tbody>
        </table>
        <p>업로드 후 7일 동안 피드에 연결되지 않은 사진도 별도로 정리합니다.</p>
      </details>
      <details id="upload-lock">
        <summary>업로드 검증과 DB 잠금 범위</summary>
        <dl className="record-points">
          <div>
            <dt>문제</dt>
            <dd>기존에는 업로드 요청과 사진 행을 잠근 뒤 R2의 <code>HeadObject</code>를 호출했습니다. 사진마다 응답을 기다리는 동안 DB&nbsp;커넥션과 행 잠금이 유지됐습니다.</dd>
          </div>
          <div>
            <dt>해결</dt>
            <dd>
              <ol>
                <li>읽기 전용 트랜잭션에서 소유자와 업로드 상태, 파일 정보를 확인한 뒤 트랜잭션 밖에서 R2 파일의 크기와 형식을 검증합니다.</li>
                <li>새 트랜잭션에서 업로드 요청 한&nbsp;건과 그 요청에 속한 모든 사진 행에 차례로 비관적 쓰기 잠금을 겁니다.
                  <small>JPA <code>PESSIMISTIC_WRITE</code> → PostgreSQL <code>FOR NO KEY UPDATE</code></small>
                </li>
                <li>잠금을 획득한 뒤 상태를 다시 확인합니다. 검증 중 다른 요청이 업로드를 완료했거나 사진이 삭제됐다면 상태 변경을 중단합니다.</li>
              </ol>
            </dd>
          </div>
          <div>
            <dt>결과</dt>
            <dd>최종 검증과 상태 변경을 처리하는 동안에만 행 잠금을 유지합니다. R2 응답을 기다리는 동안에는 DB&nbsp;커넥션을 점유하지 않습니다.</dd>
          </div>
        </dl>
      </details>
    </section>
  );
}

function LoadingTime() {
  const timeReduction = "89.52%";
  const transferReduction = "98.64%";

  return (
    <section id="speed" className="chapter">
      <h3>피드 이미지 로딩 시간 {timeReduction}&nbsp;단축</h3>
      <p>프론트엔드 팀과 함께 썸네일 요청 시 원본 사진이 전송되는 문제를 확인했습니다.
        <span>화면별 이미지 프리셋을 정의하고 Cloudflare&nbsp;Workers로 사진을 변환해 전송량을 {transferReduction}&nbsp;줄였습니다.</span></p>
      <figure className="benchmark">
        <figcaption>동일한 피드에서 측정한 평균값</figcaption>
        <div>
          <b>이미지 로딩 시간</b>
          <span>994.2 ms <i>→</i> <strong>104.2 ms</strong></span>
          <small>{timeReduction} 단축</small>
        </div>
        <div>
          <b>이미지 전송량</b>
          <span>24,981 KB <i>→</i> <strong>340 KB</strong></span>
          <small>{transferReduction} 감소</small>
        </div>
      </figure>
    </section>
  );
}

export default function Tikitak() {
  return (
    <>
      <Resources />
      <Architecture />
      <PhotoConsistency />
      <LoadingTime />
    </>
  );
}

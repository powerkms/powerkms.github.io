import { Cover } from "./component/cover"
import { Location } from "./component/location"
import "./App.scss"
import { Invitation } from "./component/invitation"
import { Calendar } from "./component/calendar"
import { Gallery } from "./component/gallery"
import { Information } from "./component/information"
import { LazyDiv } from "./component/lazyDiv"
import { ShareButton } from "./component/shareButton"
import { EVENT_PROGRAM, GIFT_ACCOUNT, RECEPTION_INFO } from "./const"
import { GALLERY_IMAGES } from "./images"

/**
 * 메인 애플리케이션 컴포넌트입니다.
 * 초대장의 각 섹션을 조합하여 화면을 구성합니다.
 *
 * @returns {JSX.Element} 애플리케이션 화면
 */
function App() {
  return (
    <div className="background">
      <div className="card-view">
        <LazyDiv className="card-group">
          {/* 메인 커버 섹션 */}
          <Cover />

          {/* 모시는 글 섹션 */}
          <Invitation />
        </LazyDiv>

        <LazyDiv className="card-group">
          {/* 행사 일시 및 카운트다운 */}
          <Calendar />

          {(EVENT_PROGRAM.length > 0 || RECEPTION_INFO) && <Information />}
        </LazyDiv>

        {GALLERY_IMAGES.length > 0 && (
          <LazyDiv className="card-group">
            <Gallery />
          </LazyDiv>
        )}

        <LazyDiv className="card-group">
          {/* 오시는 길 및 지도 섹션 */}
          <Location />
        </LazyDiv>

        <LazyDiv className="card-group">
          <section className="card rsvp">
            <h2>참석 여부</h2>
            <div className="rsvp-frame">
              <iframe
                title="퇴임 기념식 참석 여부 응답"
                src="https://docs.google.com/forms/d/e/1FAIpQLSf3hHEdQli66-J2zBlZPVMNG3LQmOZwyEWWt48tMZhRkZ93RQ/viewform?embedded=true"
                loading="lazy"
                frameBorder="0"
                marginHeight={0}
                marginWidth={0}
              >
                로드 중…
              </iframe>
            </div>
          </section>
        </LazyDiv>

        <LazyDiv className="card-group">
          <section className="card gift-account">
            <h2>축하 마음 전하실 곳</h2>
            <p className="gift-account-details">
              <span>{GIFT_ACCOUNT.bank}</span>
              <span>{GIFT_ACCOUNT.number}</span>
              <span>예금주: {GIFT_ACCOUNT.holder}</span>
            </p>
            <p className="gift-flower-notice">
              화환, 화분, 꽃다발은 정중히 사양합니다.
            </p>
          </section>
        </LazyDiv>

        {/* 카카오톡/링크 공유 버튼 */}
        <ShareButton />
      </div>
    </div>
  )
}

export default App

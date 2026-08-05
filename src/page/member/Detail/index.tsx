import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import styled from "styled-components";
import {
  GCInput,
  GCInputHead,
  GContainer,
  GHead,
  GHWrapper,
  GLButton,
  GRButton,
  GText,
  GTitle,
} from "../../../common/global.style";
import {
  COLOR,
  DEVICE,
  FONTSIZE,
  RADIUS,
  SPACING,
} from "../../../common/theme";
import { CButton } from "../../../component/CButton";
import CRadio from "../../../component/CRadio";
import { useLoadingStore } from "../../../store/loading";

const AccordionWrapper = styled.div`
  display: flex;
  flex-direction: column;
  background-color: ${COLOR.LIGHT};
  border-radius: ${RADIUS};
  padding: ${SPACING.L};
`;

const AccordionTitle = styled(GText)`
  align-content: center;
  font-size: ${FONTSIZE.MEDIUM};
  cursor: pointer;

  span {
    font-size: ${FONTSIZE.NORMAL};

    &:hover {
      opacity: 0.8;
    }
  }
`;

const Accordion = styled.div<{ $isOpen: boolean }>`
  display: grid;

  grid-template-rows: ${({ $isOpen }) =>
    $isOpen ? "1fr" : "0fr"};

  transition: grid-template-rows 350ms ease;
`;

const EditWrapper = styled.div`
  display: grid;
  grid-template-columns: auto auto;
  justify-content: end;
  gap: ${SPACING.XS};
`;

const Inner = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${SPACING.M};
  overflow: hidden;
`;

const HalfWrapper = styled.div`
  display: grid;
  grid-template-columns: 1fr 24px 1fr;

  ${DEVICE.MOBILE} {
    display: flex;
    flex-direction: column;
    grid-template-columns: auto;
  }
`;

const VLine = styled.hr`
  color: white;
`;

const InfoWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${SPACING.XS};
`;

function MemberDetail() {
  const tmp = {
    id: "user id",
    name: "홍길동",
    gender: "male",
    phone: "010-1234-1234",
    memo: "회원입니다.",
    ticketList: [
      {
        tid: "reg_week_1_total_4_day_30",
        isRegular: true,
        weeklyCount: 1,
        totalCount: 1,
        remainCount: 4,
        state: "USE",
        startDt: "2026-01-01",
        expireDt: "2026-12-31",
      },
      {
        tid: "reg_week_1_total_4_day_30",
        isRegular: true,
        weeklyCount: 1,
        totalCount: 1,
        remainCount: 4,
        state: "EXPIRE",
        startDt: "2026-01-01",
        expireDt: "2026-12-31",
      },
      {
        tid: "reg_week_1_total_4_day_30",
        isRegular: true,
        weeklyCount: 1,
        totalCount: 1,
        remainCount: 4,
        state: "CLOSE",
        startDt: "2026-01-01",
        expireDt: "2026-12-31",
      },
    ],
    manager: "이윤형",
    targetDate: ["화, 목"],
    checkinHistory: [
      "2026-01-01",
      "2026-01-01",
      "2026-01-01",
      "2026-01-01",
      "2026-01-01",
    ],
  };

  const nav = useNavigate();
  const { id } = useParams();

  const { testLoading } = useLoadingStore();

  const [isOpenInfo, setIsOpenInfo] = useState(true);
  const [isOpenTicket, setIsOpenTicket] = useState(false);
  const [isOpenHistory, setIsOpenHistory] = useState(false);
  const [name, setName] = useState(tmp.name);
  const [gender, setGender] = useState(tmp.gender);
  const [phone, setPhone] = useState(tmp.phone);
  const [memo, setMemo] = useState(tmp.memo);
  const [ticketList, setTicketList] = useState(
    tmp.ticketList,
  );
  const [manager, setManager] = useState(tmp.manager);
  const [targetDate, setTargetDate] = useState(
    tmp.targetDate,
  );
  const [checkinHistory, setCheckinHistory] = useState(
    tmp.checkinHistory,
  );

  function clickBack() {
    nav("/member", { replace: true });
  }

  function clickOpenInfo() {
    setIsOpenInfo((prev) => !prev);
  }

  function clickOpenTicket() {
    setIsOpenTicket((prev) => !prev);
  }

  function clickOpenHistory() {
    setIsOpenHistory((prev) => !prev);
  }

  function clickDelete() {}

  function clickSave() {}

  function changeGender() {
    setGender((prev) =>
      prev === "male" ? "female" : "male",
    );
  }

  useEffect(() => {
    testLoading();
    // id값으로 member detail 조회해야함
  }, []);

  return (
    <GContainer>
      <GHead>
        <GLButton onClick={clickBack}>⬅️뒤로가기</GLButton>
        <GTitle>회원 정보</GTitle>
      </GHead>

      <AccordionWrapper>
        <AccordionTitle onClick={clickOpenInfo}>
          기본정보{" "}
          <span>{isOpenInfo ? "닫기🔼" : "보기🔽"}</span>
        </AccordionTitle>
        <Accordion $isOpen={isOpenInfo}>
          <Inner>
            <EditWrapper>
              <GRButton
                $bgColor={COLOR.GREY}
                $color={COLOR.WHITE}
              >
                삭제
              </GRButton>
              <GRButton
                $bgColor={COLOR.PRIMARY}
                $color={COLOR.WHITE}
              >
                저장
              </GRButton>
            </EditWrapper>

            <HalfWrapper>
              <InfoWrapper>
                <GHWrapper>
                  <GCInputHead>이름</GCInputHead>
                  <GCInput value={name} />
                </GHWrapper>
                <GHWrapper>
                  <GCInputHead>성별</GCInputHead>
                  <CRadio
                    name="gender"
                    value={gender}
                    onChange={changeGender}
                    option={[
                      { label: "남", value: "male" },
                      { label: "여", value: "female" },
                    ]}
                  ></CRadio>
                </GHWrapper>
                <GHWrapper>
                  <GCInputHead>연락처</GCInputHead>
                  <GCInput value={phone} />
                </GHWrapper>
              </InfoWrapper>
              <VLine />
              <InfoWrapper>
                <GHWrapper>
                  <GCInputHead>메모</GCInputHead>
                  <GCInput value={memo} />
                </GHWrapper>
                <GHWrapper>
                  <GCInputHead>담당자</GCInputHead>
                  <GCInput value={manager} />
                </GHWrapper>
                <GHWrapper>
                  <GCInputHead>출석요일</GCInputHead>
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns:
                        "1fr 1fr 1fr 1fr 1fr",
                      gap: "4px",
                    }}
                  >
                    <CButton $bgColor={COLOR.WHITE}>
                      월
                    </CButton>
                    <CButton $bgColor={COLOR.PRIMARY}>
                      화
                    </CButton>
                    <CButton $bgColor={COLOR.WHITE}>
                      수
                    </CButton>
                    <CButton $bgColor={COLOR.PRIMARY}>
                      목
                    </CButton>
                    <CButton $bgColor={COLOR.WHITE}>
                      금
                    </CButton>
                    <CButton $bgColor={COLOR.PRIMARY}>
                      토
                    </CButton>
                    <CButton $bgColor={COLOR.WHITE}>
                      일
                    </CButton>
                  </div>
                </GHWrapper>
              </InfoWrapper>
            </HalfWrapper>
          </Inner>
        </Accordion>
      </AccordionWrapper>

      <AccordionWrapper>
        <AccordionTitle onClick={clickOpenTicket}>
          회원권{" "}
          <span>{isOpenTicket ? "닫기🔼" : "보기🔽"}</span>
        </AccordionTitle>
        <Accordion $isOpen={isOpenTicket}>
          <Inner>
            <GRButton>회원권 추가 ➕</GRButton>

            <HalfWrapper>
              <InfoWrapper>
                <GHWrapper>
                  <GCInputHead>이름</GCInputHead>
                  <GCInput value={name} />
                </GHWrapper>
                <GHWrapper>
                  <GCInputHead>성별</GCInputHead>
                  <CRadio
                    name="gender"
                    value={gender}
                    onChange={changeGender}
                    option={[
                      { label: "남", value: "male" },
                      { label: "여", value: "female" },
                    ]}
                  ></CRadio>
                </GHWrapper>
                <GHWrapper>
                  <GCInputHead>연락처</GCInputHead>
                  <GCInput value={phone} />
                </GHWrapper>
              </InfoWrapper>
              <VLine />
              <InfoWrapper>
                <GHWrapper>
                  <GCInputHead>메모</GCInputHead>
                  <GCInput value={memo} />
                </GHWrapper>
                <GHWrapper>
                  <GCInputHead>담당자</GCInputHead>
                  <GCInput value={manager} />
                </GHWrapper>
                <GHWrapper>
                  <GCInputHead>출석요일</GCInputHead>
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns:
                        "1fr 1fr 1fr 1fr 1fr",
                      gap: "4px",
                    }}
                  >
                    <CButton $bgColor={COLOR.WHITE}>
                      월
                    </CButton>
                    <CButton $bgColor={COLOR.PRIMARY}>
                      화
                    </CButton>
                    <CButton $bgColor={COLOR.WHITE}>
                      수
                    </CButton>
                    <CButton $bgColor={COLOR.PRIMARY}>
                      목
                    </CButton>
                    <CButton $bgColor={COLOR.WHITE}>
                      금
                    </CButton>
                    <CButton $bgColor={COLOR.PRIMARY}>
                      토
                    </CButton>
                    <CButton $bgColor={COLOR.WHITE}>
                      일
                    </CButton>
                  </div>
                </GHWrapper>
              </InfoWrapper>
            </HalfWrapper>
          </Inner>
        </Accordion>
      </AccordionWrapper>

      <AccordionWrapper>
        <AccordionTitle onClick={clickOpenHistory}>
          출석{" "}
          <span>{isOpenHistory ? "닫기🔼" : "보기🔽"}</span>
        </AccordionTitle>
        <Accordion $isOpen={isOpenHistory}>
          <Inner>
            <EditWrapper>
              <GRButton>📌 최근 30일</GRButton>
              <GRButton>출석 기록 추가 ➕</GRButton>
            </EditWrapper>

            <HalfWrapper>
              <InfoWrapper>
                <GHWrapper>
                  <GCInputHead>이름</GCInputHead>
                  <GCInput value={name} />
                </GHWrapper>
                <GHWrapper>
                  <GCInputHead>성별</GCInputHead>
                  <CRadio
                    name="gender"
                    value={gender}
                    onChange={changeGender}
                    option={[
                      { label: "남", value: "male" },
                      { label: "여", value: "female" },
                    ]}
                  ></CRadio>
                </GHWrapper>
                <GHWrapper>
                  <GCInputHead>연락처</GCInputHead>
                  <GCInput value={phone} />
                </GHWrapper>
              </InfoWrapper>
              <VLine />
              <InfoWrapper>
                <GHWrapper>
                  <GCInputHead>메모</GCInputHead>
                  <GCInput value={memo} />
                </GHWrapper>
                <GHWrapper>
                  <GCInputHead>담당자</GCInputHead>
                  <GCInput value={manager} />
                </GHWrapper>
                <GHWrapper>
                  <GCInputHead>출석요일</GCInputHead>
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns:
                        "1fr 1fr 1fr 1fr 1fr",
                      gap: "4px",
                    }}
                  >
                    <CButton $bgColor={COLOR.WHITE}>
                      월
                    </CButton>
                    <CButton $bgColor={COLOR.PRIMARY}>
                      화
                    </CButton>
                    <CButton $bgColor={COLOR.WHITE}>
                      수
                    </CButton>
                    <CButton $bgColor={COLOR.PRIMARY}>
                      목
                    </CButton>
                    <CButton $bgColor={COLOR.WHITE}>
                      금
                    </CButton>
                    <CButton $bgColor={COLOR.PRIMARY}>
                      토
                    </CButton>
                    <CButton $bgColor={COLOR.WHITE}>
                      일
                    </CButton>
                  </div>
                </GHWrapper>
              </InfoWrapper>
            </HalfWrapper>
          </Inner>
        </Accordion>
      </AccordionWrapper>
    </GContainer>
  );
}

export default MemberDetail;

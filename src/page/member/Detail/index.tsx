import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import styled, { css } from "styled-components";
//
import {
  Container,
  Grid,
  Hover,
  Text,
} from "../../../common/common.style";
import {
  COLOR,
  FONTSIZE,
  RADIUS,
  SPACING,
} from "../../../common/theme";
import CButton from "../../../component/CButton";
import CEmpty from "../../../component/CEmpty";
import { useLoadingStore } from "../../../store/loading";
import AddMemberTicketModal from "../component/AddMemberTicketModal";
import DeleteConfirmModal from "../component/DeleteConfirmModal";
import HistoryCard from "../component/HistoryCard";
import MemberInfo from "../component/MemberInfo";
import TableHeader from "../component/TableHeader";
import TicketCard from "../component/TicketCard";

const Accordion = styled.div`
  display: flex;
  flex-direction: column;
  background-color: ${COLOR.LIGHT};
  border-radius: ${RADIUS};
  padding: ${SPACING.L};
`;

const Title = styled(Text)`
  font-size: ${FONTSIZE.M};

  span {
    margin-inline: ${SPACING.S};
    font-size: ${FONTSIZE.XS};
    opacity: 0.8;
  }

  cursor: pointer;

  ${Hover(css`
    span {
      opacity: 0.7;
    }
  `)}
`;

const Content = styled.div<{ $isOpen: boolean }>`
  display: grid;

  grid-template-rows: ${({ $isOpen }) =>
    $isOpen ? "1fr" : "0fr"};

  transition: grid-template-rows 350ms ease;
`;

const Top = styled(Grid)`
  grid-template-columns: auto auto;
  justify-content: end;
`;

const Inner = styled.div`
  display: flex;
  overflow: hidden;
  flex-direction: column;
  gap: ${SPACING.L};
`;

const TableHeaderBar = styled.div<{ $column?: string }>`
  display: grid;
  grid-template-columns: ${({ $column }) =>
    $column ?? "repeat(4, 1fr)"};
  background-color: ${COLOR.WHITE};
  border-radius: ${RADIUS};
  font-size: ${FONTSIZE.S};
  padding: ${SPACING.S};
`;

function MemberDetail() {
  const tmp = {
    id: "user id",
    name: "홍길동",
    gender: "MALE",
    phone: "010-1234-1234",
    memo: "회원입니다.",
    ticketList: [
      {
        tid: "reg_week_1_total_4_day_30",
        isRegular: true,
        isGroup: false,
        weeklyCount: 1,
        totalCount: 1,
        remainCount: 4,
        state: "USE",
        startDt: "2026-01-01",
        expireDt: "2026-12-31",
      },
      {
        tid: "reg_week_1_total_4_day_30",
        isRegular: false,
        isGroup: false,
        weeklyCount: 1,
        totalCount: 1,
        remainCount: 4,
        state: "EXPIRE",
        startDt: "2026-01-01",
        expireDt: "2026-12-31",
      },
      {
        tid: "reg_week_1_total_4_day_30",
        isRegular: false,
        isGroup: true,
        weeklyCount: 1,
        totalCount: 1,
        remainCount: 4,
        state: "CLOSE",
        startDt: "2026-01-01",
        expireDt: "2026-12-31",
      },
      {
        tid: "reg_week_1_total_4_day_30",
        isRegular: true,
        isGroup: true,
        weeklyCount: 1,
        totalCount: 1,
        remainCount: 4,
        state: "USE",
        startDt: "2026-01-01",
        expireDt: "2026-12-31",
      },
      {
        tid: "reg_week_1_total_4_day_30",
        isRegular: false,
        isGroup: false,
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
        sGroup: false,
        weeklyCount: 1,
        totalCount: 1,
        remainCount: 4,
        state: "CLOSE",
        startDt: "2026-01-01",
        expireDt: "2026-12-31",
      },
    ],
    manager: "이윤형",
    targetDayList: ["TUE", "THU"],
    checkinHistory: [
      {
        cdt: "2026-01-01",
        time: "13:30:51",
        action: "CHECKIN",
        manager: "이윤형",
      },
      {
        cdt: "2026-01-01",
        time: "13:30:51",
        action: "CHECKIN",
        manager: "이윤형",
      },
      {
        cdt: "2026-01-01",
        time: "13:30:51",
        action: "CANCEL",
        manager: "이윤형",
      },
      {
        cdt: "2026-01-01",
        time: "13:30:51",
        action: "CHECKIN",
        manager: "이윤형",
      },
      {
        cdt: "2026-01-01",
        time: "13:30:51",
        action: "CHECKIN",
        manager: "이윤형",
      },
      {
        cdt: "2026-01-01",
        time: "13:30:51",
        action: "CHECKIN",
        manager: "이윤형",
      },
      {
        cdt: "2026-01-01",
        time: "13:30:51",
        action: "CHECKIN",
        manager: "이윤형",
      },
      {
        cdt: "2026-01-01",
        time: "13:30:51",
        action: "CHECKIN",
        manager: "이윤형",
      },
      {
        cdt: "2026-01-01",
        time: "13:30:51",
        action: "CANCEL",
        manager: "이윤형",
      },
    ],
  };

  const nav = useNavigate();
  const { id } = useParams();

  const { testLoading } = useLoadingStore();

  const [isShowDeleteConfirm, setIsShowDeleteConfirm] =
    useState(false);
  const [isShowAddTicketModal, setIsShowAddTicketModal] =
    useState(false);
  const [
    isShowDetailTicketModal,
    setIsShowDetailTicketModal,
  ] = useState(false);
  const [isShowAddHistoryModal, setIsShowAddHistoryModal] =
    useState(false);
  const [isShowChangePeriod, setIsShowChangePeriod] =
    useState(false);
  const [isOpenInfo, setIsOpenInfo] = useState(true);
  const [isOpenTicket, setIsOpenTicket] = useState(false);
  const [isOpenHistory, setIsOpenHistory] = useState(false);
  const [ticketList, setTicketList] = useState(
    tmp.ticketList,
  );
  const [checkinHistory, setCheckinHistory] = useState(
    tmp.checkinHistory,
  );

  function clickBack() {
    if (window.history.length > 1) {
      nav(-1);
    } else {
      nav("/member", { replace: true });
    }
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

  function clickClose() {
    if (isShowDeleteConfirm) {
      setIsShowDeleteConfirm(false);
      return;
    }

    if (isShowAddTicketModal) {
      setIsShowAddTicketModal(false);
      return;
    }

    if (isShowAddHistoryModal) {
      setIsShowAddHistoryModal(false);
      return;
    }
  }

  function clickDelete() {
    setIsShowDeleteConfirm(true);
  }

  function clickConfirm() {
    testLoading();
    clickClose();
  }

  function clickSave() {
    testLoading();
  }

  function clickAddTicket() {
    setIsShowAddTicketModal(true);
  }

  function handleAddTicket(data: {
    tid: string;
    mid: string;
    weeklyCount: number;
    monthlyCount: number;
    totalCount: number;
    startDate: Date;
    endDate: Date;
    expire: number;
  }) {
    console.log(data);
    testLoading();
    clickClose();
  }

  useEffect(() => {
    testLoading();
    // id값으로 member detail 조회해야함
  }, []);

  return (
    <Container>
      <Grid>
        <CButton.Normal $align="left" onClick={clickBack}>
          ⬅️뒤로가기
        </CButton.Normal>

        <Accordion>
          <Title $align="left" onClick={clickOpenInfo}>
            기본정보
            <span>{isOpenInfo ? "닫기🔼" : "보기🔽"}</span>
          </Title>
          <Content $isOpen={isOpenInfo}>
            <Inner>
              <Top>
                <CButton.Border
                  $align="right"
                  $color={COLOR.DANGER}
                  $bgColor={COLOR.WHITE}
                  onClick={clickDelete}
                >
                  삭제
                </CButton.Border>
                <CButton.Normal
                  $align="right"
                  $bgColor={COLOR.PRIMARY}
                  $color={COLOR.WHITE}
                  onClick={clickSave}
                >
                  저장
                </CButton.Normal>
              </Top>

              <MemberInfo
                data={{
                  name: tmp.name,
                  gender: tmp.gender,
                  phone: tmp.phone,
                  memo: tmp.memo,
                  manager: tmp.manager,
                  targetDayList: tmp.targetDayList,
                }}
              />
            </Inner>
          </Content>
        </Accordion>

        <Accordion>
          <Title $align="left" onClick={clickOpenTicket}>
            회원권 ({tmp.ticketList.length} 개)
            <span>
              {isOpenTicket ? "닫기🔼" : "보기🔽"}
            </span>
          </Title>
          <Content $isOpen={isOpenTicket}>
            <Inner>
              <Top>
                <CButton.Normal
                  $align="right"
                  onClick={clickAddTicket}
                >
                  회원권 추가 ➕
                </CButton.Normal>
              </Top>

              {tmp.ticketList.length ? (
                <Grid>
                  <TableHeaderBar $column="2fr 2fr 1fr 1fr">
                    <TableHeader
                      label="회원권"
                      align="left"
                      disabled={true}
                      isShowMobile={true}
                    />
                    <TableHeader
                      label="유효기간"
                      align="left"
                      disabled={true}
                      isShowMobile={true}
                    />
                    <TableHeader
                      label="잔여회차"
                      disabled={true}
                      isShowMobile={true}
                    />
                    <TableHeader
                      label="상태"
                      disabled={true}
                      isShowMobile={true}
                    />
                  </TableHeaderBar>

                  {tmp.ticketList.map((data, index) => (
                    <TicketCard key={index} data={data} />
                  ))}
                </Grid>
              ) : (
                <CEmpty>
                  ⚠️ 보유한 회원권이 없습니다.
                </CEmpty>
              )}
            </Inner>
          </Content>
        </Accordion>

        <Accordion>
          <Title $align="left" onClick={clickOpenHistory}>
            출석 ({tmp.checkinHistory.length} 개)
            <span>
              {isOpenHistory ? "닫기🔼" : "보기🔽"}
            </span>
          </Title>
          <Content $isOpen={isOpenHistory}>
            <Inner>
              <Top>
                <CButton.Normal $align="right">
                  📌 최근 30일
                </CButton.Normal>
                <CButton.Normal $align="right">
                  출석 기록 추가 ➕
                </CButton.Normal>
              </Top>

              <Grid>
                <TableHeaderBar>
                  <TableHeader
                    label="날짜"
                    align="left"
                    disabled={true}
                    isShowMobile={true}
                  />
                  <TableHeader
                    label="시간"
                    align="left"
                    disabled={true}
                    isShowMobile={true}
                  />
                  <TableHeader
                    label="요청"
                    disabled={true}
                    isShowMobile={true}
                  />
                  <TableHeader
                    label="내용"
                    disabled={true}
                    isShowMobile={true}
                  />
                </TableHeaderBar>

                {tmp.checkinHistory.length > 0 ? (
                  tmp.checkinHistory.map((data, index) => (
                    <HistoryCard key={index} data={data} />
                  ))
                ) : (
                  <CEmpty>⚠️ 출석 기록이 없습니다.</CEmpty>
                )}
              </Grid>
            </Inner>
          </Content>
        </Accordion>
      </Grid>

      {isShowDeleteConfirm && (
        <DeleteConfirmModal
          onCancel={clickClose}
          onConfirm={clickConfirm}
        />
      )}

      {isShowAddTicketModal && (
        <AddMemberTicketModal
          onCancel={clickClose}
          onAdd={handleAddTicket}
        />
      )}

      {isShowDetailTicketModal && <></>}
    </Container>
  );
}

export default MemberDetail;

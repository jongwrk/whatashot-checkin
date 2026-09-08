import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import styled, { css } from "styled-components";
//
import {
  Container,
  Grid,
  Hover,
  InnerText,
  Text,
} from "../../../common/common.style";
import {
  COLOR,
  FONTSIZE,
  RADIUS,
  SPACING,
} from "../../../common/theme";
import type {
  CheckinActionType,
  MemberGenderType,
  TicketStateType,
} from "../../../common/type";
import CButton from "../../../component/CButton";
import CDropdown, {
  type CDropdownOption,
} from "../../../component/CDropdown";
import CEmpty from "../../../component/CEmpty";
import DeleteConfirmModal from "../../../component/DeleteConfirmModal";
import { useLoadingStore } from "../../../store/loading";
import Info from "../component/Info";
import TableHeader from "../component/TableHeader";
import HistoryCard from "./component/HistoryCard";
import HistoryModal from "./component/HistoryModal";
import TicketCard from "./component/TicketCard";
import TicketModal from "./component/TicketModal";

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
  const tmp: {
    id: string;
    name: string;
    gender: MemberGenderType;
    phone: string;
    memo: string;
    manager: string;
    targetDayList: string[];
    ticketList: {
      ttid: string;
      mid: string;
      manager: string;
      format: string;
      lesson: string;
      weeklyCount: number;
      monthlyCount: number;
      totalCount: number;
      remainCount: number;
      startDt: Date;
      endDt: Date;
      expire: number;
      state: TicketStateType;
    }[];
    checkinHistory: {
      cdt: string;
      time: string;
      action: CheckinActionType;
      manager: string;
    }[];
  } = {
    id: "user id",
    name: "홍길동",
    gender: "MALE",
    phone: "010-1234-1234",
    memo: "회원입니다.",
    manager: "이윤형",
    targetDayList: ["TUE", "THU"],
    ticketList: [
      {
        ttid: "reg_week1_month4_total8_60day",
        mid: "manager id1",
        manager: "이윤형",
        format: "REGULAR",
        lesson: "PRIVATE",
        weeklyCount: 1,
        monthlyCount: 4,
        totalCount: 8,
        remainCount: 8,
        startDt: new Date(2026, 7, 28),
        endDt: new Date(
          new Date(2026, 7, 28).setDate(
            new Date(2026, 7, 28).getDate() + 60,
          ),
        ),
        expire: 60,
        state: "USE",
      },
      {
        ttid: "reg_week1_month4_total8_60day",
        mid: "manager id1",
        manager: "이윤형",
        format: "REGULAR",
        lesson: "PRIVATE",
        weeklyCount: 1,
        monthlyCount: 4,
        totalCount: 8,
        remainCount: 0,
        startDt: new Date(2026, 7, 28),
        endDt: new Date(
          new Date(2026, 7, 28).setDate(
            new Date(2026, 7, 28).getDate() + 60,
          ),
        ),
        expire: 60,
        state: "CLOSE",
      },
      {
        ttid: "reg_week1_month4_total8_60day",
        mid: "manager id1",
        manager: "이윤형",
        format: "REGULAR",
        lesson: "PRIVATE",
        weeklyCount: 1,
        monthlyCount: 4,
        totalCount: 8,
        remainCount: 8,
        startDt: new Date(2026, 7, 28),
        endDt: new Date(
          new Date(2026, 7, 28).setDate(
            new Date(2026, 7, 28).getDate() + 14,
          ),
        ),
        expire: 60,
        state: "EXPIRE",
      },
    ],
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

  const HISTORY_FILTER: CDropdownOption[] = [
    {
      id: "7day",
      label: "일주일",
    },
    {
      id: "30day",
      label: "30 일",
    },
    {
      id: "90day",
      label: "3개월",
    },
    {
      id: "180day",
      label: "6개월",
    },
  ];

  const nav = useNavigate();
  // const { id } = useParams();
  const { testLoading } = useLoadingStore();

  function clickBack() {
    if (window.history.length > 1) {
      nav(-1);
    } else {
      nav("/member", { replace: true });
    }
  }

  /// accordion
  const [isOpenInfo, setIsOpenInfo] = useState(true);
  const [isOpenTicket, setIsOpenTicket] = useState(false);
  const [isOpenHistory, setIsOpenHistory] = useState(false);

  function clickOpenInfo() {
    setIsOpenInfo((prev) => !prev);
  }

  function clickOpenTicket() {
    setIsOpenTicket((prev) => !prev);
  }

  function clickOpenHistory() {
    setIsOpenHistory((prev) => !prev);
  }

  /// modal
  const [isShowDeleteConfirm, setIsShowDeleteConfirm] =
    useState(false);
  const [isShowAddTicketModal, setIsShowAddTicketModal] =
    useState(false);
  const [isShowEditTicketModal, setIsShowEditTicketModal] =
    useState(false);
  const [isShowAddHistoryModal, setIsShowAddHistoryModal] =
    useState(false);
  const [
    isShowEditHistoryModal,
    setIsShowEditHistoryModal,
  ] = useState(false);

  const [ticketIndex, setTicketIndex] =
    useState<number>(-1);
  const [historyIndex, setHistoryIndex] =
    useState<number>(-1);

  function clickSave() {
    testLoading();
  }

  function clickDelete() {
    setIsShowDeleteConfirm(true);
  }

  function closeDeleteConfirm() {
    setIsShowDeleteConfirm(false);
  }

  function clickDeleteConfirm() {
    testLoading();
    closeDeleteConfirm();
  }

  function clickAddTicket() {
    setIsShowAddTicketModal(true);
  }

  function clickTicketCard(index: number) {
    setTicketIndex(index);
    setIsShowEditTicketModal(true);
  }

  function closeEditTicket() {
    setIsShowEditTicketModal(false);
    setTicketIndex(-1);
  }

  function closeAddTicket() {
    setIsShowAddTicketModal(false);
  }

  function clickAddHistory() {
    setIsShowAddHistoryModal(true);
  }

  function clickHistoryCard(index: number) {
    setHistoryIndex(index);
    setIsShowEditHistoryModal(true);
  }

  function closeAddHistory() {
    setIsShowAddHistoryModal(false);
  }

  function closeEditHistory() {
    setIsShowEditHistoryModal(false);
    setHistoryIndex(-1);
  }

  // const [ticketList, setTicketList] = useState(
  //   tmp.ticketList,
  // );
  // const [checkinHistory, setCheckinHistory] = useState(
  //   tmp.checkinHistory,
  // );

  const [historyFilter, setHistoryFilter] = useState(
    HISTORY_FILTER[1],
  );

  function handleSelectHistoryFilter(
    filter: CDropdownOption,
  ) {
    setHistoryFilter(filter);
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

              <Info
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
                    <TicketCard
                      key={index}
                      data={data}
                      onClick={() => clickTicketCard(index)}
                    />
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
                <CButton.Normal
                  $align="right"
                  onClick={clickAddHistory}
                >
                  출석 기록 추가 ➕
                </CButton.Normal>
              </Top>

              <CDropdown
                selectedValue={historyFilter}
                optionList={HISTORY_FILTER}
                placeholder=""
                onSelect={handleSelectHistoryFilter}
              />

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
                    <HistoryCard
                      key={index}
                      data={data}
                      onClick={() =>
                        clickHistoryCard(index)
                      }
                    />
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
          onCancel={closeDeleteConfirm}
          onConfirm={clickDeleteConfirm}
        >
          <Grid>
            <Text $size={FONTSIZE.S}>
              💡 삭제한 회원은 복구가 불가하며,
              <br />
              재가입 시 대표 승인이 있어야 합니다.
            </Text>
          </Grid>

          <Text>
            <InnerText $color={COLOR.DANGER}>
              삭제
            </InnerText>
            하시겠습니까?
          </Text>
        </DeleteConfirmModal>
      )}

      {isShowAddTicketModal && (
        <TicketModal mode="ADD" onClose={closeAddTicket} />
      )}

      {isShowEditTicketModal && (
        <TicketModal
          mode="EDIT"
          data={tmp.ticketList[ticketIndex!]}
          onClose={closeEditTicket}
        />
      )}

      {isShowAddHistoryModal && (
        <HistoryModal
          mode="ADD"
          onClose={closeAddHistory}
        />
      )}

      {isShowEditHistoryModal && (
        <HistoryModal
          mode="EDIT"
          data={tmp.checkinHistory[historyIndex]}
          onClose={closeEditHistory}
        />
      )}
    </Container>
  );
}

export default MemberDetail;

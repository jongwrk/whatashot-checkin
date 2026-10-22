import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import styled, { css } from "styled-components";
import { useShallow } from "zustand/shallow";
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
import CButton from "../../../component/CButton";
import CDropdown, {
  type CDropdownOption,
} from "../../../component/CDropdown";
import CEmpty from "../../../component/CEmpty";
import DeleteConfirmModal from "../../../component/DeleteConfirmModal";
import ResultAlert from "../../../component/ResultAlert";
import { useMemberStore } from "../../../store/member";
import type { CheckinActionType } from "../../../type/checkin";
import type { GenderType } from "../../../type/common";
import type { TicketStateType } from "../../../type/ticket";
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

const Title = styled(Text)<{ $isFixed?: boolean }>`
  font-size: ${FONTSIZE.M};

  span {
    margin-inline: ${SPACING.S};
    font-size: ${FONTSIZE.XS};
    opacity: 0.8;
  }

  cursor: ${({ $isFixed }) =>
    $isFixed ? "auto" : "pointer"};

  ${Hover(css`
    span {
      opacity: 0.5;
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

const Inner = styled.div<{ $isOpen?: boolean }>`
  display: flex;
  overflow: ${({ $isOpen }) =>
    $isOpen ? "visible" : "hidden"};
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
  const nav = useNavigate();
  const { id } = useParams();

  const {
    memberInfo,
    memberTicketList,
    memberHistoryList,
    getMemberInfo,
    getMemberTicketList,
    getMemberHistoryList,
    setMemberInfo,
    clearMemberInfo,
  } = useMemberStore(
    useShallow((state) => ({
      memberInfo: state.memberInfo,
      memberTicketList: state.memberTicketList,
      memberHistoryList: state.memberHistoryList,
      getMemberInfo: state.getMemberInfo,
      getMemberTicketList: state.getMemberTicketList,
      getMemberHistoryList: state.getMemberHistoryList,
      setMemberInfo: state.setMemberInfo,
      clearMemberInfo: state.clearMemberInfo,
    })),
  );

  const [memberInfoData, setMemberInfoData] =
    useState(memberInfo);

  const tmp: {
    id: string;
    name: string;
    gender: GenderType;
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

  function clickBack() {
    nav("/member", { replace: true });
  }

  /// accordion
  const [isOpenTicket, setIsOpenTicket] = useState(false);
  const [isOpenHistory, setIsOpenHistory] = useState(false);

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
  const [isShowAlert, setIsShowAlert] = useState(false);
  const [alertMessage, setAlertMessage] = useState("");

  const [ticketIndex, setTicketIndex] =
    useState<number>(-1);
  const [historyIndex, setHistoryIndex] =
    useState<number>(-1);

  function validMemberInfo() {
    if (
      !memberInfoData?.name ||
      memberInfoData.name.includes(" ")
    ) {
      setAlertMessage(
        "이름은 공백을 포함하거나 입력할 수 없습니다.",
      );
      return false;
    }

    if (
      !memberInfoData.phone ||
      memberInfoData.phone.includes(" ")
    ) {
      setAlertMessage(
        "연락처는 공백을 포함하거나 입력할 수 없습니다.",
      );
      return false;
    }

    if (memberInfoData.phone.length < 13) {
      setAlertMessage("연락처 형식이 옳바르지 않습니다.");
      return false;
    }

    if (!memberInfo?.gender) {
      setAlertMessage("성별을 지정하세요.");
      return false;
    }

    if (!memberInfo.mid) {
      setAlertMessage("담당자를 지정하세요.");
      return false;
    }

    return true;
  }

  function clickSave() {
    const isValid = validMemberInfo();
    if (!isValid) {
      setIsShowAlert(true);
      return;
    }

    setMemberInfo(
      memberInfoData?.id!,
      memberInfoData?.name!,
      memberInfoData?.phone!,
      memberInfoData?.mid!,
      memberInfoData?.gender!,
      memberInfoData?.memo!,
      memberInfoData?.targetDayList!,
    );
  }

  function clickCloseAlert() {
    setIsShowAlert(false);
    setAlertMessage("");
  }

  function clickDelete() {
    setIsShowDeleteConfirm(true);
  }

  function closeDeleteConfirm() {
    setIsShowDeleteConfirm(false);
  }

  async function clickDeleteConfirm() {
    if (!memberInfo) {
      return;
    }

    // await setMemberInfo();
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

  const [historyFilter, setHistoryFilter] = useState(
    HISTORY_FILTER[1],
  );

  function handleSelectHistoryFilter(
    filter: CDropdownOption,
  ) {
    setHistoryFilter(filter);
  }

  useEffect(() => {
    if (!id) {
      nav(-1);
      return;
    }

    if (!memberInfo) {
      getMemberInfo(id);
    }
  }, [id]);

  return (
    <Container>
      <Grid>
        <CButton.Normal $align="left" onClick={clickBack}>
          ⬅️뒤로가기
        </CButton.Normal>

        <Accordion>
          <Title $align="left" $isFixed>
            📌 기본정보
          </Title>
          <Content $isOpen>
            <Inner $isOpen>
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
                data={memberInfoData}
                setData={setMemberInfoData}
              />
            </Inner>
          </Content>
        </Accordion>

        <Accordion>
          <Title $align="left" onClick={clickOpenTicket}>
            🪪 회원권 ({memberTicketList?.length ?? "0"} 개)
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

              {memberTicketList?.length ? (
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

                  {memberTicketList?.map((data, index) => (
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
            📅 출석 ({tmp.checkinHistory.length} 개)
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

      {isShowAlert && (
        <ResultAlert
          title="회원 정보 수정"
          onClick={clickCloseAlert}
          children={
            <Grid>
              <Text>{alertMessage}</Text>
            </Grid>
          }
        />
      )}
    </Container>
  );
}

export default MemberDetail;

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
import { RESPONSE_MESSAGE } from "../../../constant/response";
import type { IMemberTicket } from "../../../model/member";
import { useMemberStore } from "../../../store/member";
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
    getMemberHistoryList,
    addMemberTicket,
    addMemberHistory,
    setMemberInfo,
    setMemberTicket,
    setMemberHistory,
    delMemberInfo,
    delMemberTicket,
  } = useMemberStore(
    useShallow((state) => ({
      memberInfo: state.memberInfo,
      memberTicketList: state.memberTicketList,
      memberHistoryList: state.memberHistoryList,
      getMemberInfo: state.getMemberInfo,
      getMemberHistoryList: state.getMemberHistoryList,
      addMemberTicket: state.addMemberTicket,
      addMemberHistory: state.addMemberHistory,
      setMemberInfo: state.setMemberInfo,
      setMemberTicket: state.setMemberTicket,
      setMemberHistory: state.setMemberHistory,
      delMemberInfo: state.delMemberInfo,
      delMemberTicket: state.delMemberTicket,
    })),
  );

  const [memberInfoData, setMemberInfoData] =
    useState(memberInfo);

  const HISTORY_FILTER: CDropdownOption[] = [
    {
      id: "7",
      label: "일주일",
    },
    {
      id: "30",
      label: "30 일",
    },
    {
      id: "90",
      label: "3개월",
    },
    {
      id: "180",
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

    if (!memberInfoData?.gender) {
      setAlertMessage("성별을 지정하세요.");
      return false;
    }

    if (!memberInfoData.mid) {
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
    if (!memberInfoData || !memberInfoData.id) {
      return;
    }

    await delMemberInfo(memberInfoData.id!);
    closeDeleteConfirm();

    clickBack();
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

  function validMemberTicket(data: IMemberTicket) {
    ///u t m star tend
    if (!data.uid) {
      setAlertMessage(
        "회원 정보가 올바르지 않습니다.\n오류가 반복될 경우 관리자에게 문의하세요.",
      );
      return false;
    }

    if (!data.tid) {
      setAlertMessage(
        "회원권-레슨 정보가 올바르지 않습니다.",
      );
      return false;
    }

    if (!data.mid) {
      setAlertMessage("담당자 정보가 올바르지 않습니다.");
      return false;
    }

    if (!data.startDt) {
      setAlertMessage(
        "유효기간 - 시작일 설정이 올바르지 않습니다.",
      );
      return false;
    }

    if (!data.endDt) {
      setAlertMessage(
        "유효기간 - 시작일 설정이 올바르지 않습니다.",
      );
      return false;
    }

    return true;
  }

  async function hadleSubmit(
    mode: string,
    data: IMemberTicket,
  ) {
    const isValid = validMemberTicket(data);
    if (!isValid) {
      setIsShowAlert(true);
      return;
    }

    const paramStart = data.startDt!.toDate().toISOString();
    const paramEnd = data.endDt!.toDate().toISOString();

    let code;

    if (mode === "ADD") {
      code = await addMemberTicket(
        data.uid!,
        data.tid!,
        data.mid!,
        data.manager!,
        paramStart,
        paramEnd,
      );
    } else {
      if (!data.id) {
        setAlertMessage(
          "회원권 정보가 올바르지 않습니다.\n오류가 반복될 경우 관리자에게 문의하세요.",
        );
        setIsShowAlert(true);
        return;
      }

      code = await setMemberTicket(
        data.uid!,
        data.id,
        data.tid!,
        data.mid!,
        data.manager!,
        paramStart,
        paramEnd,
      );
    }

    if (code === 200) {
      if (mode === "ADD") {
        setIsShowAddTicketModal(false);
      } else {
        setIsShowEditTicketModal(false);
        setTicketIndex(-1);
      }

      return;
    }

    setAlertMessage(RESPONSE_MESSAGE[code!]);
    setIsShowAlert(true);
  }

  async function handleDelete(utid?: string) {
    if (!memberInfoData || !memberInfoData.id) {
      setAlertMessage(
        "회원 정보가 올바르지 않습니다.\n오류가 반복될 경우 관리자에게 문의하세요.",
      );
      setIsShowAlert(true);
      return;
    }

    if (!utid) {
      setAlertMessage(
        "회원 정보가 올바르지 않습니다.\n오류가 반복될 경우 관리자에게 문의하세요.",
      );
      setIsShowAlert(true);
      return;
    }

    const code = await delMemberTicket(
      memberInfoData.id,
      utid,
    );

    if (code === 200) {
      setIsShowEditTicketModal(false);
      return;
    }

    setAlertMessage(RESPONSE_MESSAGE[code!]);
    setIsShowAlert(true);
  }

  function validHistoryData(
    date: Date,
    mid: string,
    manager: string,
  ) {
    if (!date) {
      setAlertMessage(
        "출석을 기록할 날짜와 시간을 선택하세요.",
      );
      setIsShowAlert(true);
      return false;
    }

    if (mid === "") {
      setAlertMessage(
        "출석 기록을 요청할 담당자를 선택하세요.",
      );
      setIsShowAlert(true);
      return false;
    }

    const memberTicket = memberTicketList?.find(
      (mt) => mt.state === "USE",
    );

    if (!memberTicket) {
      setAlertMessage(
        `${memberInfo?.name ?? ""} 회원은 유효한 회원권이 없어
        출석 기록을 추가할 수 없습니다.`,
      );
      setIsShowAlert(true);
      return false;
    }

    return { isValid: true, utid: memberTicket.id! };
  }

  async function handleAddHistory(
    date: Date,
    mid: string,
    manager: string,
  ) {
    const validResult = validHistoryData(
      date,
      mid,
      manager,
    );

    if (!validResult) {
      return;
    }

    const code = await addMemberHistory(
      id!,
      validResult.utid,
      mid,
      manager,
      date.toISOString(),
      Number(historyFilter.id),
    );

    if (code === 200) {
      setIsShowAddHistoryModal(false);
      return;
    }

    setAlertMessage(RESPONSE_MESSAGE[code!]);
    setIsShowAlert(true);
  }

  async function handleRevertHistory(
    date: Date,
    mid: string,
    manager: string,
    cid?: string,
    utid?: string,
  ) {
    const validResult = validHistoryData(
      date,
      mid,
      manager,
    );

    if (!validResult) {
      return;
    }

    const code = await setMemberHistory(
      id!,
      cid!,
      utid!,
      mid,
      manager,
      Number(historyFilter.id),
    );

    if (code === 200) {
      setIsShowEditHistoryModal(false);
      return;
    }

    setAlertMessage(RESPONSE_MESSAGE[code!]);
    setIsShowAlert(true);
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
            📅 출석 ({memberHistoryList?.length ?? 0} 개)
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

                {memberHistoryList?.length ? (
                  memberHistoryList.map((data, index) => (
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
        <TicketModal
          mode="ADD"
          data={null}
          uid={id}
          onSubmit={hadleSubmit}
          onClose={closeAddTicket}
        />
      )}

      {isShowEditTicketModal && (
        <TicketModal
          mode="EDIT"
          data={
            memberTicketList === null
              ? null
              : memberTicketList![ticketIndex]
          }
          onSubmit={hadleSubmit}
          onDelete={handleDelete}
          onClose={closeEditTicket}
        />
      )}

      {isShowAddHistoryModal && (
        <HistoryModal
          mode="ADD"
          onAdd={handleAddHistory}
          onClose={closeAddHistory}
        />
      )}

      {isShowEditHistoryModal && (
        <HistoryModal
          mode="EDIT"
          data={memberHistoryList![historyIndex]}
          onRevert={handleRevertHistory}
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

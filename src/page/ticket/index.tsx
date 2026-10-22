import { useEffect, useState } from "react";
//
import { useShallow } from "zustand/shallow";
import {
  Container,
  Content,
  Grid,
  InnerText,
  Text,
  Top,
} from "../../common/common.style";
import { COLOR } from "../../common/theme";
import CButton from "../../component/CButton";
import CEmpty from "../../component/CEmpty";
import ResultAlert from "../../component/ResultAlert";
import { RESPONSE_MESSAGE } from "../../constant/response";
import type { ITicket } from "../../model/ticket";
import { useTicketStore } from "../../store/ticket";
import Card from "./component/Card";
import EditModal from "./component/EditModal";

function TicketIndex() {
  const {
    ticketList,
    getTicketList,
    addTicket,
    setTicket,
    delTicket,
  } = useTicketStore(
    useShallow((state) => ({
      ticketList: state.ticketList,
      getTicketList: state.getTicketList,
      addTicket: state.addTicket,
      setTicket: state.setTicket,
      delTicket: state.delTicket,
    })),
  );

  const [isShowAddModal, setIsShowAddModal] =
    useState(false);
  const [isShowDetailModal, setIsShowDetailModal] =
    useState(false);
  const [isShowResultAlert, setIsShowResultAlert] =
    useState(false);
  const [selected, setSelected] = useState(0);
  const [resMessage, setResMessage] = useState("");

  function clickAdd() {
    setIsShowAddModal(true);
  }

  function clickCard(index: number) {
    setSelected(index);
    setIsShowDetailModal(true);
  }

  function clickClose() {
    if (isShowResultAlert) {
      setIsShowResultAlert(false);
      setResMessage("");
      return;
    }

    if (isShowAddModal) {
      setIsShowAddModal(false);
      return;
    }

    if (isShowDetailModal) {
      setIsShowDetailModal(false);
      return;
    }
  }

  function validTicket(ticketInfo: ITicket) {
    if (ticketInfo.format === "") {
      setResMessage("회원권 종류(정규/쿠폰)를 선택하세요.");
      setIsShowResultAlert(true);
      return false;
    }

    if (ticketInfo.lesson === "") {
      setResMessage("회원권 유형(개인/그룹)을 선택하세요.");
      setIsShowResultAlert(true);
      return false;
    }

    if (!ticketInfo.price || ticketInfo.price! <= 0) {
      setResMessage("회원권 가격을 입력하세요.");
      setIsShowResultAlert(true);
      return false;
    }

    if (
      ticketInfo.format === "REGULAR" &&
      ticketInfo.weeklyCount! <= 0
    ) {
      setResMessage("회원권 주간 횟수를 선택하세요.");
      setIsShowResultAlert(true);
      return false;
    }

    if (
      ticketInfo.format === "COUPON" &&
      ticketInfo.monthlyCount! <= 0
    ) {
      setResMessage("회원권 주간 횟수를 선택하세요.");
      setIsShowResultAlert(true);
      return false;
    }

    if (
      !ticketInfo.totalCount ||
      ticketInfo.totalCount <= 0
    ) {
      setResMessage(
        "회원권 총 횟수는 자동 계산 됩니다.\n주/월간 횟수와 유효기간을 설정하세요.",
      );
      setIsShowResultAlert(true);
      return false;
    }

    return true;
  }

  async function handleAddTicket(ticketInfo: ITicket) {
    const isValid = validTicket(ticketInfo);
    if (!isValid) {
      return;
    }

    const code = await addTicket(
      ticketInfo.format,
      ticketInfo.lesson,
      ticketInfo.price,
      ticketInfo.weeklyCount,
      ticketInfo.monthlyCount,
      ticketInfo.totalCount,
      ticketInfo.duration,
      ticketInfo.priceList,
    );

    if (code === 200) {
      clickClose();
      return;
    }

    setResMessage(RESPONSE_MESSAGE[code!]);
    setIsShowResultAlert(true);
  }

  async function handleSetTicket(ticketInfo: ITicket) {
    const isValid = validTicket(ticketInfo);
    if (!isValid) {
      return;
    }

    const code = await setTicket(
      ticketInfo.id,
      ticketInfo.format,
      ticketInfo.lesson,
      ticketInfo.price,
      ticketInfo.weeklyCount,
      ticketInfo.monthlyCount,
      ticketInfo.totalCount,
      ticketInfo.duration,
      ticketInfo.priceList,
    );

    if (code === 200) {
      clickClose();
      return;
    }

    setResMessage(RESPONSE_MESSAGE[code ?? 500]);
    setIsShowResultAlert(true);
  }

  async function handleDelTicket(tid?: string) {
    if (!tid) {
      setResMessage(
        "회원권 ID 오류, 관리자에게 문의하세요.",
      );
      setIsShowResultAlert(true);
      return;
    }

    const code = await delTicket(tid);

    if (code === 200) {
      clickClose();
      return;
    }

    setResMessage(RESPONSE_MESSAGE[code ?? 500]);
    setIsShowResultAlert(true);
  }

  useEffect(() => {
    if (!ticketList) {
      getTicketList();
    }
  }, [ticketList]);

  return (
    <Container>
      <Content>
        <Top>
          <Text $align="left">
            {ticketList?.length ? (
              <>
                총 회원권{" "}
                <InnerText $color={COLOR.PRIMARY}>
                  {ticketList?.length}
                </InnerText>
                개
              </>
            ) : (
              ""
            )}
          </Text>
          <CButton.Normal
            $align="right"
            $color={COLOR.WHITE}
            $bgColor={COLOR.GREY}
            onClick={clickAdd}
          >
            회원권 등록➕
          </CButton.Normal>
        </Top>

        {ticketList?.length ? (
          <Grid $column="repeat(4, 1fr)" $mobile="1fr 1fr">
            {ticketList.map((data, index) => (
              <Card
                key={index}
                data={data}
                onClick={() => clickCard(index)}
              />
            ))}
          </Grid>
        ) : (
          <CEmpty>⚠️ 등록된 회원권이 없습니다.</CEmpty>
        )}
      </Content>

      {isShowDetailModal && (
        <EditModal
          mode="EDIT"
          onSave={handleSetTicket}
          onDelete={handleDelTicket}
          onClose={clickClose}
          data={ticketList![selected] ?? undefined}
        />
      )}

      {isShowAddModal && (
        <EditModal
          mode="ADD"
          onAdd={handleAddTicket}
          onClose={clickClose}
        />
      )}

      {isShowResultAlert && (
        <ResultAlert
          title="회원권 등록"
          children={
            <Grid>
              <Text>{resMessage}</Text>
            </Grid>
          }
          onClick={clickClose}
        />
      )}
    </Container>
  );
}

export default TicketIndex;

import styled from "styled-components";
//
import { Panel, Text } from "../../../common/common.style";
import { COLOR, DEVICE } from "../../../common/theme";
import CBadge from "../../../component/CBadge";
import CButton from "../../../component/CButton";
import CCard from "../../../component/CCard";
import { GENDER_TEXT } from "../../../constant/common";
import type { ITodayCheckin } from "../../../model/home";
import { useLoadingStore } from "../../../store/loading";

const CardPanel = styled(Panel)`
  ${DEVICE.MOBILE} {
    justify-self: center;
  }
`;

function CheckinCard({ data }: { data: ITodayCheckin }) {
  const { testLoading } = useLoadingStore();

  function clickRevert() {
    testLoading();

    /// call api
  }

  function clickCheckin() {
    testLoading();

    /// call api
  }

  return (
    <CCard.Normal column="1fr 2fr 1fr 1fr 1fr" mobile="1fr">
      <CardPanel>
        <Text $align="left" $isMobile>
          {data.name}
          <CBadge>{GENDER_TEXT[data.gender ?? ""]}</CBadge>
        </Text>
        <Text $align="left">{data.phone}</Text>
      </CardPanel>
      {/* <Text>{data.ticket}</Text> */}
      {/* <CardPanel>
        <Text>{data.startDt}</Text>
        <Text>~{data.endDt}</Text>
      </CardPanel> */}
      {/* <Text>잔여 {data.remainCount}회</Text> */}

      {data.state === "CHECKIN" ? (
        <CButton.Border
          $borderColor={COLOR.GREY}
          $color={COLOR.DANGER}
          onClick={clickRevert}
        >
          출석취소
        </CButton.Border>
      ) : (
        <CButton.Normal
          $bgColor={COLOR.PRIMARY}
          $color={COLOR.WHITE}
          onClick={clickCheckin}
        >
          출석체크
        </CButton.Normal>
      )}
    </CCard.Normal>
  );
}

export default CheckinCard;

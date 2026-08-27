//
import {
  Grid,
  InnerText,
  Text,
} from "../common/common.style";
import { COLOR, FONTSIZE } from "../common/theme";
import CButton from "./CButton";
import CModal from "./CModal";

function NoticeAlert({ onClick }: { onClick: () => void }) {
  return (
    <CModal title="알림">
      <Grid>
        <Text>
          💡 총 n명이
          <InnerText $color={COLOR.PRIMARY}>
            오늘 마지막 레슨
          </InnerText>
          입니다.
        </Text>
        <Text $size={FONTSIZE.S}>결제 잊지 마세요!</Text>
      </Grid>

      <Grid $column="repeat(4, 1fr)">
        <Text>홍길동</Text>
        <Text>홍길동</Text>
        <Text>홍길동</Text>
        <Text>홍길동</Text>
        <Text>홍길동</Text>
        <Text>홍길동</Text>
        <Text>홍길동</Text>
        <Text>홍길동</Text>
        <Text>홍길동</Text>
      </Grid>

      <CButton.One
        $bgColor={COLOR.GREY}
        $color={COLOR.WHITE}
        onClick={onClick}
      >
        확인
      </CButton.One>
    </CModal>
  );
}

export default NoticeAlert;

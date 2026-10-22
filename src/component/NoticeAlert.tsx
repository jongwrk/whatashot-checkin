//
import {
  Grid,
  InnerText,
  Text,
} from "../common/common.style";
import { COLOR, FONTSIZE } from "../common/theme";
import { useHomeStore } from "../store/home";
import CButton from "./CButton";
import CModal from "./CModal";

function NoticeAlert({ onClick }: { onClick: () => void }) {
  const homeData = useHomeStore((state) => state.homeData);

  return (
    <CModal title="알림">
      <Grid>
        {homeData?.todayLastMemberList?.length ? (
          <>
            <Text>
              💡 총 {homeData?.todayLastMemberList?.length}
              명이
              <InnerText $color={COLOR.PRIMARY}>
                오늘 마지막 레슨
              </InnerText>
              입니다.
            </Text>
            <Text $size={FONTSIZE.S}>
              결제 잊지 마세요!
            </Text>
          </>
        ) : (
          <Text>오늘 마지막 레슨인 회원이 없습니다.</Text>
        )}
      </Grid>

      <Grid $column="repeat(4, 1fr)">
        {homeData?.todayLastMemberList?.map((data) => (
          <Text>{data.name}</Text>
        ))}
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

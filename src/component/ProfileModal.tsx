import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useShallow } from "zustand/shallow";
//
import {
  Content,
  Grid,
  InputLabel,
  RightPanel,
  Row,
  StackPanel,
} from "../common/common.style";
import { COLOR } from "../common/theme";
import { formatPhone } from "../common/util";
import { useAuthStore } from "../store/auth";
import CButton from "./CButton";
import { CInput } from "./CInput";
import CModal from "./CModal";

function ProfileModal({
  onClick,
}: {
  onClick: () => void;
}) {
  const nav = useNavigate();

  const { user, info } = useAuthStore(
    useShallow((state) => ({
      user: state.user,
      info: state.info,
    })),
  );
  const signout = useAuthStore((state) => state.signout);

  async function clickLogout() {
    await signout();
  }

  useEffect(() => {
    if (!user) {
      onClick();
      nav("/", { replace: true });
    }
  }, [user]);

  return (
    <CModal title="내 정보">
      <Content>
        <Grid>
          <StackPanel>
            <Row>
              <InputLabel>이름</InputLabel>
              <CInput
                value={info?.name ?? "ANONYMOUS"}
                readOnly
                disabled
              />
            </Row>
            <Row>
              <InputLabel>이메일</InputLabel>
              <CInput
                value={info?.email ?? "-"}
                readOnly
                disabled
              />
            </Row>
            <Row>
              <InputLabel>연락처</InputLabel>
              <CInput
                value={formatPhone(info?.phone ?? "-")}
                readOnly
                disabled
              />
            </Row>
          </StackPanel>
        </Grid>
      </Content>

      <Grid $column="1fr 1fr">
        <CButton.Border
          $color={COLOR.DANGER}
          $borderColor={COLOR.GREY}
          $align="left"
          onClick={clickLogout}
        >
          로그아웃
        </CButton.Border>
        <RightPanel>
          <CButton.Normal
            $bgColor={COLOR.GREY}
            $color={COLOR.WHITE}
            onClick={onClick}
          >
            닫기
          </CButton.Normal>
        </RightPanel>
      </Grid>
    </CModal>
  );
}

export default ProfileModal;

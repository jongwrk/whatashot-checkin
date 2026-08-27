import { useState, type ChangeEvent } from "react";
//
import {
  Content,
  Grid,
  InputLabel,
  RightPanel,
  Row,
} from "../../../common/common.style";
import { GENDER_LIST } from "../../../common/constant";
import { COLOR, WIDTH } from "../../../common/theme";
import CButton from "../../../component/CButton";
import { CInput } from "../../../component/CInput";
import CModal from "../../../component/CModal";
import CRadio from "../../../component/CRadio";

function AddManagerModal({
  onCancel,
  onSubmit,
}: {
  onCancel: () => void;
  onSubmit: () => void;
}) {
  const [gender, setGender] = useState("MALE");

  function changeGender(e: ChangeEvent<HTMLInputElement>) {
    const newValue = e.target.value;
    setGender(newValue);
  }

  return (
    <CModal title="신규 직원 등록">
      <Content $width={WIDTH.SMALL}>
        <Grid>
          <Row>
            <InputLabel>이름</InputLabel>
            <CInput
              name="name"
              placeholder="이름을 입력하세요."
              $borderColor={COLOR.LIGHT}
              required
            />
          </Row>
          <Row>
            <InputLabel>연락처</InputLabel>
            <CInput
              placeholder="연락처를 입력하세요."
              $borderColor={COLOR.LIGHT}
              required
            />
          </Row>
          <Row>
            <InputLabel>성별</InputLabel>
            <CRadio
              name="gender"
              value={gender}
              onChange={changeGender}
              option={GENDER_LIST}
            />
          </Row>
          <Row>
            <InputLabel>아이디</InputLabel>
            <CInput
              type="email"
              placeholder="아이디를 입력하세요."
              required
              $borderColor={COLOR.LIGHT}
            />
          </Row>
        </Grid>
      </Content>

      <RightPanel>
        <CButton.Border
          $borderColor={COLOR.GREY}
          onClick={onCancel}
        >
          취소
        </CButton.Border>
        <CButton.Normal
          $bgColor={COLOR.PRIMARY}
          $color={COLOR.WHITE}
          onClick={onSubmit}
        >
          등록
        </CButton.Normal>
      </RightPanel>
    </CModal>
  );
}

export default AddManagerModal;

import { useState, type ChangeEvent } from "react";
//
import {
  Content,
  Grid,
  InputLabel,
  RightPanel,
  Row,
} from "../../../common/common.style";
import { COLOR, WIDTH } from "../../../common/theme";
import { formatPhone } from "../../../common/util";
import CButton from "../../../component/CButton";
import { CInput } from "../../../component/CInput";
import CModal from "../../../component/CModal";
import CRadio from "../../../component/CRadio";
import { GENDER_LIST } from "../../../constant/common";
import type { GenderType } from "../../../type/common";

function AddModal({
  onCancel,
  onSubmit,
}: {
  onCancel: () => void;
  onSubmit: (
    name: string,
    phone: string,
    gender: GenderType,
    email: string,
  ) => Promise<void>;
}) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [gender, setGender] = useState<GenderType>("MALE");
  const [email, setEmail] = useState("");

  function changeInputName(
    e: ChangeEvent<HTMLInputElement>,
  ) {
    const newValue = e.target.value;
    setName(newValue);
  }

  function changeInputPhone(
    e: ChangeEvent<HTMLInputElement>,
  ) {
    const newValue = e.target.value;
    const formatted = formatPhone(newValue);
    setPhone(formatted);
  }

  function changeGender(e: ChangeEvent<HTMLInputElement>) {
    const newValue = e.target.value as GenderType;
    setGender(newValue ?? "MALE");
  }

  function changeInputEmail(
    e: ChangeEvent<HTMLInputElement>,
  ) {
    const newValue = e.target.value;
    setEmail(newValue);
  }

  function keydownEnter(
    e: React.KeyboardEvent<HTMLInputElement>,
  ) {
    if (e.key === "Enter") {
      onSubmit(name, phone, gender, email);
    }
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
              maxLength={50}
              value={name}
              onChange={changeInputName}
            />
          </Row>
          <Row>
            <InputLabel>연락처</InputLabel>
            <CInput
              placeholder="연락처를 입력하세요."
              $borderColor={COLOR.LIGHT}
              required
              maxLength={13}
              value={phone}
              onChange={changeInputPhone}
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
              maxLength={50}
              type="email"
              placeholder="아이디(이메일 주소)를 입력하세요."
              required
              $borderColor={COLOR.LIGHT}
              value={email}
              onChange={changeInputEmail}
              onKeyDown={keydownEnter}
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
          onClick={() =>
            onSubmit(name, phone, gender, email)
          }
        >
          등록
        </CButton.Normal>
      </RightPanel>
    </CModal>
  );
}

export default AddModal;

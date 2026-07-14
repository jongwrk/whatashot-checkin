import { useState } from "react";
import {
  CInput,
  CInputHead,
  CModalBottom,
  CModalTitle,
  HorizonWrapper,
  WrapperFixedWidth,
} from "../../../common/global.style";
import { COLOR } from "../../../common/theme";
import { CButton } from "../../../component/CButton";
import CModal from "../../../component/CModal";
import CRadioGender from "../../../component/CRadioGender";

function AddManagerModal({
  onCancel,
  onSubmit,
}: {
  onCancel: () => void;
  onSubmit: () => void;
}) {
  const [gender, setGender] = useState("male");

  function changeGender() {
    if (gender === "male") {
      setGender("female");
    } else {
      setGender("male");
    }
  }

  return (
    <CModal>
      <CModalTitle>신규 직원 등록</CModalTitle>

      <WrapperFixedWidth>
        <HorizonWrapper>
          <CInputHead>이름</CInputHead>
          <CInput
            name="name"
            placeholder="직원의 이름을 입력하세요."
            $borderColor={COLOR.GREY}
            required
          ></CInput>
        </HorizonWrapper>
        <HorizonWrapper>
          <CInputHead>연락처</CInputHead>
          <CInput
            placeholder="직원의 연락처를 입력하세요."
            $borderColor={COLOR.GREY}
            required
          ></CInput>
        </HorizonWrapper>
        <HorizonWrapper>
          <CInputHead>성별</CInputHead>
          <CRadioGender
            name="gender"
            value={gender}
            $bgColor="white"
            $borderColor={COLOR.GREY}
            onChange={changeGender}
            option={[
              { label: "남", value: "male" },
              { label: "여", value: "female" },
            ]}
          ></CRadioGender>
        </HorizonWrapper>
        <HorizonWrapper>
          <CInputHead>아이디</CInputHead>
          <CInput
            type="email"
            placeholder="직원이 사용할 아이디를 입력하세요."
            required
            $borderColor={COLOR.GREY}
          ></CInput>
        </HorizonWrapper>
      </WrapperFixedWidth>

      <CModalBottom>
        <div></div>
        <CButton
          $bgColor={COLOR.GREY}
          $color={COLOR.WHITE}
          onClick={onCancel}
        >
          취소
        </CButton>
        <CButton
          $bgColor={COLOR.PRIMARY}
          $color={COLOR.WHITE}
          onClick={onSubmit}
        >
          등록
        </CButton>
      </CModalBottom>
    </CModal>
  );
}

export default AddManagerModal;

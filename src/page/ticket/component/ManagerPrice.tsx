import { useState } from "react";
import {
  CInput,
  CInputHead,
  HorizonWrapper,
} from "../../../common/global.style";
import { COLOR } from "../../../common/theme";
import { DynamicDiv, Unit } from "../ticket.style";

function ManagerPrice({
  data,
}: {
  data: {
    id: string;
    name: string;
    price: number;
  };
}) {
  const [price, setPrice] = useState(data.price);

  return (
    <HorizonWrapper>
      <CInputHead>{data.name}</CInputHead>
      <DynamicDiv display="grid" col="1fr auto" gap="10px">
        <CInput
          name="price"
          value={price}
          $borderColor={COLOR.GREY}
          $textAlign="center"
          required
        ></CInput>
        <Unit>원</Unit>
      </DynamicDiv>
    </HorizonWrapper>
  );
}

export default ManagerPrice;

/** @jsxImportSource @emotion/react */
import {mobileMediaQuery, SkeletonButton, SkeletonLabel} from '@consus/react-ui-v2';
import {useTheme} from '@emotion/react';
import styled from '@emotion/styled';

export const ButtonContainer = styled.div`
  display: flex;
  gap: ${({theme}: any) => theme.spacing.xs}px;
  flex-wrap: wrap;
  
  ${mobileMediaQuery} {
    div {
      width: 100%;
    }
  }

`

export interface FormRadioGroupSkeletonProps {
    showLabel?: boolean;
    quantity?: number;
    buttonWidth?: string;
}

export const FormRadioGroupSkeleton = ({
                                           showLabel = true,
                                           quantity = 5,
                                           buttonWidth = '125px'
                                       }: FormRadioGroupSkeletonProps) => {
    const theme = useTheme();

    return (<div>
        {
            showLabel && <SkeletonLabel theme={theme}/>
        }
        <ButtonContainer theme={theme}>
            {
                Array.from(Array(quantity).keys()).map((index: number) => <SkeletonButton width={buttonWidth}
                                                                                          key={`button${index}`}/>)
            }
        </ButtonContainer>
    </div>)
};

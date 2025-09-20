import React from "react";
import { useStyle } from "./hooks";
import withContext from "./withContext";

interface AltBarSqProps {
    w: number,
    h: number,
    scale: number,
    onClick: () => void,
}

const AltBarSq: React.FC<AltBarSqProps> = (props: AltBarSqProps) => {
    const { parentStyle, barStyle } = useStyle(props.w, props.h, props.scale)
    return (
        <>
            {
                [0, 1].map((i: number) => (
                    <div style={parentStyle(i)} onClick={props.onClick}>
                        <div style={barStyle()}>

                        </div>
                    </div>
                ))
            }
        </>
    )
}

export default withContext(AltBarSq)
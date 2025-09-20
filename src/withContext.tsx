import React from "react";
import { useAnimatedScale, useDimension } from "./hooks";

const withContext = (MainFC: React.FC<any>): React.FC<any> => {
    return (props: any) => {
        const { w, h } = useDimension()
        const { scale, start: onClick } = useAnimatedScale()
        const currProps = {
            w,
            h,
            scale,
            onClick,
        }
        const newProps = {
            ...props,
            ...currProps,
        }
        return (
            <MainFC {...newProps}>

            </MainFC>
        )
    }
}

export default withContext



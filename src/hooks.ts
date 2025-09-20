import { useState, useEffect } from 'react'

export interface UseAnimatedScaleProps {
    scale: number
    start: () => void
}

export const useAnimatedScale = (scGap: number = 0.01, delay: number = 20): UseAnimatedScaleProps => {
    const [scale, setScale] = useState<number>(0)
    const [animated, setAnimated] = useState<boolean>(false)
    return {
        scale,
        start() {
            if (!animated) {
                setAnimated(true)
                const interval = setInterval(() => {
                    setScale((prev: number): number => {
                        if (prev > 1) {
                            setAnimated(false)
                            clearInterval(interval)
                            return 0
                        }
                        return prev + scGap
                    })
                })
            }
        }
    }
}

export interface UseDimensionProps {
    w: number
    h: number
}

export const useDimension = (): UseDimensionProps => {
    const [w, setW] = useState(window.innerWidth)
    const [h, setH] = useState(window.innerHeight)
    useEffect(() => {
        const resizeListener = () => {
            setW(window.innerWidth)
            setH(window.innerHeight)
        }
        window.addEventListener('resize', resizeListener, false)
    }, [])
    return {
        w,
        h
    }
}
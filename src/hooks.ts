import { useState, useEffect, CSSProperties } from 'react'

export interface UseAnimatedScaleProps {
    dir: number
    scale: number
    start: () => void
}

export const useAnimatedScale = (scGap: number = 0.04, delay: number = 20): UseAnimatedScaleProps => {
    const [scale, setScale] = useState<number>(0)
    const [animated, setAnimated] = useState<boolean>(false)
    const [dir, setDir] = useState<number>(1)
    return {
        dir,
        scale,
        start() {
            if (!animated) {
                const og = scale
                setAnimated(true)
                const interval = setInterval(() => {
                    setScale((prev: number): number => {
                        if (prev > 1 || prev < 0) {
                            setAnimated(false)
                            clearInterval(interval)
                            setDir(dir * -1)
                            return og + dir
                        }

                        return prev + scGap * dir
                    })
                }, delay)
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

export interface UseStyleProps {
    parentStyle(i: number): CSSProperties
    barStyle(): CSSProperties
}

const sinify = (scale: number): number => Math.sin(scale * Math.PI)

export const useStyle = (w: number, h: number, scale: number): UseStyleProps => {
    const size: number = Math.min(w, h) / 10
    const rot: number = 90
    const background: string = "indigo"
    const position = 'absolute'
    const sf = scale
    return {
        parentStyle(i: number): CSSProperties {
            return {
                left: `${w / 2}px`,
                top: `${h / 2}px`,
                position: 'absolute',
                transform: `rotate(${rot * (1 - 2 * i) * sf}deg)`,
            }
        },
        barStyle(): CSSProperties {
            return {
                position: 'absolute',
                top: `${-size * 0.5}px`,
                left: `${-size * 0.5}px`,
                width: `${size}px`,
                height: `${size / 2}px`,
                background,
            }
        }
    }
}
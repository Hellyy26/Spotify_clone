import { createContext, useEffect, useRef, useState } from "react";
import { songsData } from "../assets/assets";

export const Playercontext = createContext()
const PlayercontextProvider = (props) => {
    const audioref = useRef()
    const seekbg = useRef()
    const seekbar = useRef()

    const [track, settrack] = useState(songsData[0])
    const [playstatus, setplaystatus] = useState(false)
    const [time, settime] = useState({
        currentTime: {
            second: 0,
            minute: 0
        },
        totalTime: {
            second: 0,
            minute: 0
        }
    })

    const play = () => {
        audioref.current.play()
        setplaystatus(true)
    }
    const pause = () => {
        audioref.current.pause()
        setplaystatus(false)
    }

    const playwithid = async (id) => {
        await settrack(songsData[id])
        await audioref.current.play()
        setplaystatus(true)
    }

    const previous = async () => {
        if (track.id > 0) {
            await settrack(songsData[track.id - 1])
            await audioref.current.play()
            setplaystatus(true)
        }
    }

    const next = async () => {
        if (track.id < songsData.length - 1) {
            await settrack(songsData[track.id + 1])
            await audioref.current.play()
            setplaystatus(true)
        }
    }

    const searchbar = () => {
        <div className="p-4 w-full">
            <input
                type="text"
                placeholder="Search for a song..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full p-2 rounded-lg border border-gray-300 focus:outline-none"></input>
            </div>
    }

    const seeksong=async(e)=>{
                audioref.current.currentTime = ((e.nativeEvent.offsetX / seekbg.current.offsetWidth) * audioref.current.duration)
            }

    useEffect(() => {
                setTimeout(() => {
                    audioref.current.ontimeupdate = () => {
                        seekbar.current.style.width = (Math.floor(audioref.current.currentTime / audioref.current.duration * 100)) + "%"
                        settime({
                            currentTime: {
                                second: Math.floor(audioref.current.currentTime % 60),
                                minute: Math.floor(audioref.current.currentTime / 60)
                            },
                            totalTime: {
                                second: Math.floor(audioref.current.duration % 60),
                                minute: Math.floor(audioref.current.duration / 60)
                            }
                        }
                        )
                    }

                }, 1000);
    }, [audioref])

            const contextvalue = {
                audioref,
                seekbar,
                seekbg,
                track, settrack,
                playstatus, setplaystatus,
                time, settime,
                play, pause,
                playwithid,
                previous, next,
                seeksong,searchbar
            }
            return (
            <Playercontext.Provider value={contextvalue}>
                {props.children}
            </Playercontext.Provider>
            )
}
 export default PlayercontextProvider
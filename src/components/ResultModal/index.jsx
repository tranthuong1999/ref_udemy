import React, { useImperativeHandle, useRef } from 'react'

const ResultModal = ({ tagetTime, result, ref }) => {
    console.log({ tagetTime })
    console.log({ result })

    const dialog = useRef()

    useImperativeHandle(ref, () => {
        return {
            open() {
                dialog.current.showModal()
            }
        }
    })

    return (
        <dialog className='result-modal' ref={dialog}>
            <h2> Your {result}</h2>
            <p> The taget time was <strong> {tagetTime} second</strong></p>
            <p> You stoped the timer with <strong> X seconds left</strong></p>
            <form method='dialog'>
                <button> Close</button>
            </form>
        </dialog>
    )
}

export default ResultModal

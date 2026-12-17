import React from 'react'

const SummaryCards = ({ loading, image, title, netAmount }) => {

    if (netAmount == null || loading == true) {
        return (<div>Loading...</div>)
    }

    return (
        <div>
            <div style={{display: 'flex', alignItems:'center', gap: '5px'}}>
                <img src={image} alt="" />
                <p>{title}</p>
            </div>
            <span>₹{netAmount.toLocaleString("en-US")}</span>
        </div>
    )
}

export default SummaryCards
import React from 'react'

const QRCode = () => {
  return (
    <div className='outercontainer'>
        <div className='container'>
        <h2>QR Code Generator</h2>
      <div>
        <img src="./images/qr.png" alt=" qr image" />        
      </div>

      <div className='inputfields'>
        <label htmlFor="url">Data for QR Code:</label>
        <input type="text" name='url'/>
        
        <label htmlFor="size">image size(eg:150):</label>
        <input type="text" name='size'/>
      </div>

      <div className="btns">
        <button>Generate QR Code</button>
        <button style={{backgroundColor:"green"}}>Download QR Code</button>
      </div>

      <div className='footer'>
        <p>Designed by <span>braveen</span></p>
      </div>
    </div>
    </div>
  )
}

export default QRCode

import { useState } from 'react'
import './UsbDemo.css'

function UsbDemo() {
  const [device, setDevice] = useState(null)
  const [status, setStatus] = useState('Not connected')
  const [error, setError] = useState(null)
  const [isSupported, setIsSupported] = useState(true)

  const handleConnect = async () => {
    setError(null)

    // Check if WebUSB is supported
    if (!navigator.usb) {
      setIsSupported(false)
      setError('WebUSB is not supported in this browser. Try Chrome, Edge, or Opera.')
      return
    }

    try {
      setStatus('Requesting device...')

      // Request a USB device - this opens a browser dialog
      // The user must explicitly select a device
      const selectedDevice = await navigator.usb.requestDevice({
        filters: [] // Empty filters = show all USB devices
      })

      setDevice(selectedDevice)
      setStatus(`Connected to: ${selectedDevice.productName || 'Unknown Device'}`)

      console.log('Device info:', {
        vendorId: selectedDevice.vendorId,
        productId: selectedDevice.productId,
        productName: selectedDevice.productName,
        manufacturerName: selectedDevice.manufacturerName,
        serialNumber: selectedDevice.serialNumber
      })

    } catch (err) {
      if (err.name === 'NotFoundError') {
        setStatus('No device selected')
        setError('You need to select a USB device from the browser dialog.')
      } else {
        setStatus('Connection failed')
        setError(`Error: ${err.message}`)
      }
      console.error('USB connection error:', err)
    }
  }

  const handleDisconnect = () => {
    setDevice(null)
    setStatus('Disconnected')
    setError(null)
  }

  return (
    <div className="usb-demo">
      <h2>🔌 WebUSB Live Demo</h2>
      <p className="usb-description">
        Click the button to connect a USB device directly from your browser.
        This uses the WebUSB API - no drivers needed.
      </p>

      <div className="usb-status">
        <div className={`status-indicator ${device ? 'connected' : 'disconnected'}`}>
          <span className="status-dot"></span>
          <span className="status-text">{status}</span>
        </div>

        {device && (
          <div className="device-info">
            <strong>Device:</strong> {device.productName || 'Unknown'}<br />
            <strong>Manufacturer:</strong> {device.manufacturerName || 'Unknown'}<br />
            <strong>Vendor ID:</strong> 0x{device.vendorId?.toString(16).padStart(4, '0')}<br />
            <strong>Product ID:</strong> 0x{device.productId?.toString(16).padStart(4, '0')}
          </div>
        )}

        {error && (
          <div className="error-message">
            {error}
          </div>
        )}

        {!isSupported && (
          <div className="warning-message">
            <strong>Browser Not Supported</strong><br />
            WebUSB requires Chrome 61+, Edge 79+, or Opera 48+.<br />
            It won't work in Firefox or Safari yet.
          </div>
        )}
      </div>

      <div className="usb-actions">
        {!device ? (
          <button onClick={handleConnect} className="usb-button connect">
            Connect USB Device
          </button>
        ) : (
          <button onClick={handleDisconnect} className="usb-button disconnect">
            Disconnect
          </button>
        )}
      </div>

      <div className="usb-info">
        <details>
          <summary>What can you do with this?</summary>
          <ul>
            <li>Connect to Arduino boards and read sensor data</li>
            <li>Talk to USB serial devices (FTDI, CH340, etc.)</li>
            <li>Control hardware directly from the browser</li>
            <li>Build web-based device configuration tools</li>
            <li>Create browser-based firmware flashers</li>
            <li>Connect to 3D printers, CNC machines, etc.</li>
          </ul>
          <p>
            <strong>Note:</strong> This only requests permission to connect.
            Actually communicating with the device requires opening it and
            transferring data - check the browser console for device info.
          </p>
        </details>
      </div>
    </div>
  )
}

export default UsbDemo

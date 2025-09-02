// WebSocket连接实例
let ws = null

/**
 * 关闭当前的WebSocket连接
 * 如果存在连接，则关闭并清空连接实例
 */
export const closeWebSocket = () => {
  if (ws) {
    ws.close()
    ws = null
  }
}

// 持续连接
export const initWebSocket = (url, onMessage, onOpen = null, onClose = null) => {
  ws = new WebSocket(url)

  ws.onopen = () => {
    console.log('WebSocket已连接')
    if (onOpen) {
      onOpen() // 连接成功时执行回调
    }
  }
  ws.onmessage = onMessage
  ws.onerror = (err) => console.error('WebSocket错误', err)
  ws.onclose = () => {
    console.log('WebSocket已关闭')
    if (onClose) {
      onClose() // 关闭或连接失败时执行回调
    }
  }
}

/**
 * 通过WebSocket发送图像数据
 * @param {Object} sendData - 要发送的数据对象，通常包含图像的base64编码及其他信息
 *
 * 发送前会打印数据到控制台，确保WebSocket连接处于打开状态后发送
 */
export const sendImageData = (sendData) => {
  console.log('=== sendImageData 函数被调用 ===');
  console.log('sendData:', sendData);
  console.log('WebSocket 状态:', ws ? ws.readyState : 'WebSocket未初始化');
  console.log('WebSocket.OPEN 常量值:', WebSocket.OPEN);

  if (ws && ws.readyState === WebSocket.OPEN) {
    console.log('WebSocket已连接，正在发送数据...');
    ws.send(JSON.stringify(sendData))
    console.log('数据已发送');
  } else {
    console.log('WebSocket未连接，无法发送数据');
    if (!ws) {
      console.log('WebSocket实例不存在');
    } else {
      console.log('WebSocket状态不是OPEN，当前状态:', ws.readyState);
    }
  }
}

/**
 * 定时捕获视频帧并通过WebSocket发送
 *
 * @param {HTMLVideoElement} videoEl - 视频元素，用于捕获当前帧
 * @param {number} fps - 每秒捕获帧数，默认5帧
 * @param {Object} sendDataTemplate - 发送数据的模板对象，允许附加额外字段
 *
 * 该函数创建一个canvas，将视频帧绘制到canvas上，转换为base64格式JPEG图像，
 * 并将图像数据和时间戳合并到发送数据对象中，通过WebSocket发送
 *
 * 使用setInterval实现定时捕获，捕获频率由fps控制
 */
let captureTimer = null

export const startVideoCapture = (videoEl, fps = 5, sendDataTemplate = {}) => {
  const canvas = document.createElement('canvas')
  const context = canvas.getContext('2d')

  captureTimer = setInterval(() => {
    const width = videoEl.videoWidth
    const height = videoEl.videoHeight

    if (width && height) {
      canvas.width = width
      canvas.height = height
      context.drawImage(videoEl, 0, 0, width, height)
      const base64Data = canvas.toDataURL('image/jpeg', 0.8) // 压缩比80%
      // const base64Image = base64Data.split(',')[1]
      const sendData = {
        ...sendDataTemplate,
        image: base64Data,
      }
      sendImageData(sendData)
    }
  }, 1000 / fps)
}

/**
 * 停止视频帧捕获
 * 清除定时器，停止发送视频帧数据
 */
export const stopVideoCapture = () => {
  if (captureTimer) {
    clearInterval(captureTimer)
    captureTimer = null
  }
}

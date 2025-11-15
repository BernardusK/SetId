class getWebSocket {
  get newClientPromise() {
    return new Promise((resolve, reject) => {
      let wsClient = new WebSocket(`wss://${process.env.REACT_APP_WEBSOCKET}`, 'echo-protocol');;
      wsClient.onopen = () => {
        console.log('Connection established')
        resolve(wsClient);
      }
      wsClient.onerror = error => {
        console.log('error')
        console.log(error)
      }
    }) 
  }
  get clientPromise() {
    if (!this.promise) {
      this.promise = this.newClientPromise
    }
    return this.promise;
  }
}

export default getWebSocket;
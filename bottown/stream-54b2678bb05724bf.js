// One stream for the entire campaign. Blood sends interleaved 48 kHz stereo
// in 400-frame multiples; Web Audio pulls at the device's own sample rate.
class GameStream extends AudioWorkletProcessor {
  constructor(){
    super()
    this.ring=new Int16Array(16384*2)
    this.rate=48000/sampleRate
    this.reset()
    this.port.onmessage=({data})=>{
      if(!data){this.reset();return}
      const block=new Int16Array(data)
      // Discard stale audio after the device stops reading, never build
      // an unbounded delay between a shot and the sound of the shot.
      if(this.end-this.pos>7200)this.reset()
      const start=(this.end&16383)*2
      const first=Math.min(block.length,this.ring.length-start)
      this.ring.set(block.subarray(0,first),start)
      if(first<block.length)this.ring.set(block.subarray(first))
      this.end+=block.length/2
    }
  }
  reset(){this.pos=this.end=this.level=0;this.wait=true}
  process(_,outputs){
    const [left,right]=outputs[0]
    // Start with five frames of headroom at 60 fps. After a stall, fade
    // back up only once there is enough data for continuous playback.
    if(this.wait&&this.end-this.pos<4000)return true
    this.wait=false
    for(let i=0;i<left.length;i++){
      const remaining=this.end-this.pos
      if(remaining<2){this.wait=true;break}
      const j=(Math.floor(this.pos)&16383)*2,k=(j+2)&32767
      const t=this.pos-Math.floor(this.pos)
      this.level=Math.min(1,this.level+this.rate/192,remaining/192)
      const gain=this.level/32768
      left[i]=(this.ring[j]+t*(this.ring[k]-this.ring[j]))*gain
      right[i]=(this.ring[j+1]+t*(this.ring[k+1]-this.ring[j+1]))*gain
      this.pos+=this.rate
    }
    return true
  }
}
registerProcessor('game-stream',GameStream)

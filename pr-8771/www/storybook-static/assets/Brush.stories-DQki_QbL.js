import{r as g,R as e}from"./iframe-Cg34QP0E.js";import{B as s}from"./Brush-D1MbrnR7.js";import{R as B}from"./zIndexSlice-o_ydolPm.js";import{C as p}from"./ComposedChart-BuecERhY.js";import{p as c}from"./Page-Cj8EiXz7.js";import{L as t}from"./Line-CLP1zkH4.js";import{L as D}from"./LineChart-CKwNEvCV.js";import{R as m}from"./ReferenceLine-C3lT9M5J.js";import{C as d}from"./CartesianGrid-aBYzn6wp.js";import{X as S}from"./XAxis-Ccgo6FIq.js";import{Y as A}from"./YAxis-ctAmHZJg.js";import{L as R}from"./Legend-CiPD11lf.js";import{T as w}from"./Tooltip-CqkzCaTP.js";import"./preload-helper-Dp1pzeXC.js";import"./Layer-n8unDU9o.js";import"./resolveDefaultProps-Bwg6XRon.js";import"./get-DkFe6FfX.js";import"./Text-GkNYihnA.js";import"./ZIndexLayer-E5FvF2xW.js";import"./index-D1mnp8TV.js";import"./index-DVnQ1xSC.js";import"./chartDataContext-T4DOmSS7.js";import"./RechartsWrapper-CdiiE0Qv.js";import"./axisSelectors-iVwHn1Tt.js";import"./redux-toolkit.esm-BHbfIvP9.js";import"./viewport-4b1-bpRd.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-DQSH1iDz.js";import"./index-CyhyR6Pv.js";import"./renderedTicksSlice-BCxmG1eC.js";import"./index-ZpJfzT-_.js";import"./fillDefinitions-Btl3lbHv.js";import"./zoomAnimationRegistry-BvJnxsnD.js";import"./getTicks-Bb1yiLGX.js";import"./CategoricalChart-B9nYDAcY.js";import"./CartesianChart-DGB9Bl_U.js";import"./once-Cymp7K-m.js";import"./Curve-C4xd7hAv.js";import"./types-B4d3IwpX.js";import"./step-B5gJUX_Y.js";import"./path-BBMZd4YL.js";import"./useAnimationId-8qle7Olb.js";import"./dataEntryStyles-CVwau0Ry.js";import"./Label-DO2iwCkN.js";import"./ActivePoints-CZFHe38N.js";import"./Dot-CoSAWei7.js";import"./Symbols-qHc9WL4Z.js";import"./symbol-DnG24CMg.js";import"./activeStyles-U039olu_.js";import"./ErrorBarContext-CKO9845O.js";import"./SetGraphicalItem-Cfi-0I8Y.js";import"./useIsDotOffScreen-CSK0n7CR.js";import"./ActiveShapeUtils-CmLwPyt0.js";import"./useEffectiveDataKey-DIoVoKNQ.js";import"./CartesianScaleHelper-C9Oze4oB.js";import"./CartesianAxis-TnItK9eT.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-CDf0S4FR.js";import"./Rectangle-C4iuPTZb.js";import"./util-Dxo8gN5i.js";import"./Sector-DZsb1xDR.js";const je={component:s},a={render:u=>{const[l,h]=g.useState(2),[y,k]=g.useState(5);return e.createElement(e.Fragment,null,e.createElement(B,{width:"100%",height:400},e.createElement(p,{data:c},e.createElement(t,{dataKey:"uv",isAnimationActive:!1}),e.createElement(s,{startIndex:l,endIndex:y,onChange:r=>{k(r.endIndex),h(r.startIndex)},alwaysShowText:!0}))),e.createElement("input",{type:"number","aria-label":"startIndex",value:l,onChange:r=>{const n=Number(r.target.value);Number.isInteger(n)&&h(n)}}),e.createElement("input",{"aria-label":"endIndex",value:y,onChange:r=>{const n=Number(r.target.value);Number.isInteger(n)&&k(n)}}))}},o={render:u=>e.createElement(p,{width:600,height:300,data:c,margin:{top:0,right:0,left:0,bottom:0}},e.createElement(S,{dataKey:"name"}),e.createElement(A,null),e.createElement(d,{strokeDasharray:"3 3"}),e.createElement(R,null),e.createElement(t,{type:"monotone",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8}}),e.createElement(t,{type:"monotone",dataKey:"uv",stroke:"#82ca9d"}),e.createElement(m,{stroke:"red",strokeOpacity:"red",strokeWidth:3,strokeLinecap:"round",y:1e3}),e.createElement(s,{dataKey:"name"},e.createElement(D,null,e.createElement(m,{key:"test",stroke:"red",strokeOpacity:"red",strokeWidth:3,strokeLinecap:"round",y:1e3}),e.createElement(d,{strokeDasharray:"1 1",verticalPoints:[10,20,30],horizontalPoints:[10,20,30]}),e.createElement(t,{type:"monotone",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8}}),e.createElement(t,{type:"monotone",dataKey:"uv",stroke:"#82ca9d"}))),e.createElement(w,null))},i={render:u=>e.createElement(p,{width:600,height:300,data:c},e.createElement(s,null,e.createElement(D,null,e.createElement(m,{key:"test",stroke:"red",strokeOpacity:"red",strokeWidth:3,strokeLinecap:"round",y:1e3}),e.createElement(d,{strokeDasharray:"1 1",verticalPoints:[10,20,30],horizontalPoints:[10,20,30]}),e.createElement(t,{type:"monotone",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8}}),e.createElement(t,{type:"monotone",dataKey:"uv",stroke:"#82ca9d"}))))},qe=["ControlledBrush","PanoramicBrush","NoChartBrush"];var v,C,x;a.parameters={...a.parameters,docs:{...(v=a.parameters)==null?void 0:v.docs,source:{originalSource:`{
  render: (_args: Args) => {
    const [startIndex, setStartIndex] = useState<number | undefined>(2);
    const [endIndex, setEndIndex] = useState<number | undefined>(5);
    return <>
        <ResponsiveContainer width="100%" height={400}>
          <ComposedChart data={pageData}>
            <Line dataKey="uv" isAnimationActive={false} />

            <Brush startIndex={startIndex} endIndex={endIndex} onChange={e => {
            setEndIndex(e.endIndex);
            setStartIndex(e.startIndex);
          }} alwaysShowText />
          </ComposedChart>
        </ResponsiveContainer>
        <input type="number" aria-label="startIndex" value={startIndex} onChange={evt => {
        const num = Number(evt.target.value);
        if (Number.isInteger(num)) setStartIndex(num);
      }} />
        <input aria-label="endIndex" value={endIndex} onChange={evt => {
        const num = Number(evt.target.value);
        if (Number.isInteger(num)) setEndIndex(num);
      }} />
      </>;
  }
}`,...(x=(C=a.parameters)==null?void 0:C.docs)==null?void 0:x.source}}};var E,I,f;o.parameters={...o.parameters,docs:{...(E=o.parameters)==null?void 0:E.docs,source:{originalSource:`{
  render: (_args: Args) => {
    return <ComposedChart width={600} height={300} data={pageData} margin={{
      top: 0,
      right: 0,
      left: 0,
      bottom: 0
    }}>
        <XAxis dataKey="name" />
        <YAxis />
        <CartesianGrid strokeDasharray="3 3" />
        <Legend />
        <Line type="monotone" dataKey="pv" stroke="#8884d8" activeDot={{
        r: 8
      }} />
        <Line type="monotone" dataKey="uv" stroke="#82ca9d" />
        <ReferenceLine stroke="red" strokeOpacity="red" strokeWidth={3} strokeLinecap="round" y={1000} />
        <Brush dataKey="name">
          <LineChart>
            <ReferenceLine key="test" stroke="red" strokeOpacity="red" strokeWidth={3} strokeLinecap="round" y={1000} />
            <CartesianGrid strokeDasharray="1 1" verticalPoints={[10, 20, 30]} horizontalPoints={[10, 20, 30]} />
            <Line type="monotone" dataKey="pv" stroke="#8884d8" activeDot={{
            r: 8
          }} />
            <Line type="monotone" dataKey="uv" stroke="#82ca9d" />
          </LineChart>
        </Brush>
        <Tooltip />
      </ComposedChart>;
  }
}`,...(f=(I=o.parameters)==null?void 0:I.docs)==null?void 0:f.source}}};var L,b,K;i.parameters={...i.parameters,docs:{...(L=i.parameters)==null?void 0:L.docs,source:{originalSource:`{
  render: (_args: Args) => {
    return <ComposedChart width={600} height={300} data={pageData}>
        <Brush>
          <LineChart>
            <ReferenceLine key="test" stroke="red" strokeOpacity="red" strokeWidth={3} strokeLinecap="round" y={1000} />
            <CartesianGrid strokeDasharray="1 1" verticalPoints={[10, 20, 30]} horizontalPoints={[10, 20, 30]} />
            <Line type="monotone" dataKey="pv" stroke="#8884d8" activeDot={{
            r: 8
          }} />
            <Line type="monotone" dataKey="uv" stroke="#82ca9d" />
          </LineChart>
        </Brush>
      </ComposedChart>;
  }
}`,...(K=(b=i.parameters)==null?void 0:b.docs)==null?void 0:K.source}}};export{a as ControlledBrush,i as NoChartBrush,o as PanoramicBrush,qe as __namedExportsOrder,je as default};

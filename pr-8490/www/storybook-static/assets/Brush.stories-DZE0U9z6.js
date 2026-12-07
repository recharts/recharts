import{r as g,R as e}from"./iframe-DV7-KJSx.js";import{B as s}from"./Brush-CRnDrdIb.js";import{R as B}from"./zIndexSlice-BX-FNFKo.js";import{C as p}from"./ComposedChart-ualIQLuo.js";import{p as c}from"./Page-Cj8EiXz7.js";import{L as t}from"./Line-CApTR9wR.js";import{L as D}from"./LineChart-CZoin-F0.js";import{R as m}from"./ReferenceLine-Cmq6k5Om.js";import{C as d}from"./CartesianGrid-Dy0m4THJ.js";import{X as S}from"./XAxis-CWg10vwF.js";import{Y as A}from"./YAxis-CaW_QLvv.js";import{L as R}from"./Legend-DPAyAkMB.js";import{T as w}from"./Tooltip-S1EQ3zYh.js";import"./preload-helper-Dp1pzeXC.js";import"./Layer-WnYy3uL7.js";import"./resolveDefaultProps-D9KwF8z6.js";import"./get-cmkoey9f.js";import"./Text-DE_W-Fa1.js";import"./ZIndexLayer-BHa7X-10.js";import"./index-plkk5vgN.js";import"./index-DhnASElW.js";import"./chartDataContext-CWZz3HuY.js";import"./axisSelectors-D6iD5DXq.js";import"./redux-toolkit.esm-CTvN3wE2.js";import"./polarAxisSelectors-rRjvEIYq.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dk7V-rFc.js";import"./RechartsWrapper-B_NxzQRx.js";import"./index-DtVVjHqx.js";import"./index-BOJpi634.js";import"./renderedTicksSlice-DNVUfpXw.js";import"./index-C7d3wQaH.js";import"./fillDefinitions-CKTX8Tg1.js";import"./CartesianChart-B-A2zarN.js";import"./CategoricalChart-BS2Sd1SW.js";import"./getRadiusAndStrokeWidthFromDot-Dy_APaZE.js";import"./Curve-BTdYZY5e.js";import"./types-B40HeHlZ.js";import"./step-CFKiNRYt.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-lC40LMy4.js";import"./dataEntryStyles-S7Caorka.js";import"./Label-B9gyEyJe.js";import"./ActivePoints-JZYnSVcK.js";import"./Dot-BbTJ-Ckj.js";import"./activeStyles-C-aYWAFP.js";import"./useAnimationId-BJnVgzhV.js";import"./Symbols--PLDsx3C.js";import"./symbol-Clm1PgNH.js";import"./ErrorBarContext-D75ubHHR.js";import"./SetGraphicalItem-B50L_B__.js";import"./ActiveShapeUtils-BostS4sA.js";import"./useEffectiveDataKey-DNc5fRdV.js";import"./CartesianAxis-DJMFNrOM.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./CartesianScaleHelper-C9Oze4oB.js";import"./getUniqPayload-CoFXUqrN.js";import"./uniqBy-BLirxoNh.js";import"./iteratee-Db5Ik611.js";import"./isArguments-D_mRQkS-.js";import"./Cross-U9q7lmor.js";import"./Rectangle-DA1CxwdS.js";import"./util-Dxo8gN5i.js";import"./Sector-DVQcn0u9.js";const je={component:s},a={render:u=>{const[l,h]=g.useState(2),[y,k]=g.useState(5);return e.createElement(e.Fragment,null,e.createElement(B,{width:"100%",height:400},e.createElement(p,{data:c},e.createElement(t,{dataKey:"uv",isAnimationActive:!1}),e.createElement(s,{startIndex:l,endIndex:y,onChange:r=>{k(r.endIndex),h(r.startIndex)},alwaysShowText:!0}))),e.createElement("input",{type:"number","aria-label":"startIndex",value:l,onChange:r=>{const n=Number(r.target.value);Number.isInteger(n)&&h(n)}}),e.createElement("input",{"aria-label":"endIndex",value:y,onChange:r=>{const n=Number(r.target.value);Number.isInteger(n)&&k(n)}}))}},o={render:u=>e.createElement(p,{width:600,height:300,data:c,margin:{top:0,right:0,left:0,bottom:0}},e.createElement(S,{dataKey:"name"}),e.createElement(A,null),e.createElement(d,{strokeDasharray:"3 3"}),e.createElement(R,null),e.createElement(t,{type:"monotone",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8}}),e.createElement(t,{type:"monotone",dataKey:"uv",stroke:"#82ca9d"}),e.createElement(m,{stroke:"red",strokeOpacity:"red",strokeWidth:3,strokeLinecap:"round",y:1e3}),e.createElement(s,{dataKey:"name"},e.createElement(D,null,e.createElement(m,{key:"test",stroke:"red",strokeOpacity:"red",strokeWidth:3,strokeLinecap:"round",y:1e3}),e.createElement(d,{strokeDasharray:"1 1",verticalPoints:[10,20,30],horizontalPoints:[10,20,30]}),e.createElement(t,{type:"monotone",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8}}),e.createElement(t,{type:"monotone",dataKey:"uv",stroke:"#82ca9d"}))),e.createElement(w,null))},i={render:u=>e.createElement(p,{width:600,height:300,data:c},e.createElement(s,null,e.createElement(D,null,e.createElement(m,{key:"test",stroke:"red",strokeOpacity:"red",strokeWidth:3,strokeLinecap:"round",y:1e3}),e.createElement(d,{strokeDasharray:"1 1",verticalPoints:[10,20,30],horizontalPoints:[10,20,30]}),e.createElement(t,{type:"monotone",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8}}),e.createElement(t,{type:"monotone",dataKey:"uv",stroke:"#82ca9d"}))))},qe=["ControlledBrush","PanoramicBrush","NoChartBrush"];var v,C,x;a.parameters={...a.parameters,docs:{...(v=a.parameters)==null?void 0:v.docs,source:{originalSource:`{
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

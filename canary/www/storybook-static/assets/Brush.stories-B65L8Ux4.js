import{r as g,R as e}from"./iframe-CocPDhRV.js";import{B as s}from"./Brush-Dko2Bn2q.js";import{R as B}from"./zIndexSlice-CTWtPMrj.js";import{C as p}from"./ComposedChart-Bn5Y8CL_.js";import{p as c}from"./Page-Cj8EiXz7.js";import{L as t}from"./Line-C51L9tqh.js";import{L as D}from"./LineChart-CjypjOdz.js";import{R as m}from"./ReferenceLine-C5mVhXr4.js";import{C as d}from"./CartesianGrid-Bg36JbB2.js";import{X as S}from"./XAxis-BxTLA6YZ.js";import{Y as A}from"./YAxis-D141JMDK.js";import{L as R}from"./Legend-DRMFMB1f.js";import{T as w}from"./Tooltip-DE3wqrfM.js";import"./preload-helper-Dp1pzeXC.js";import"./Layer-DidPKJ0b.js";import"./resolveDefaultProps-1uXrS6-a.js";import"./get-DkFe6FfX.js";import"./Text-DoaIf7vv.js";import"./ZIndexLayer-CeEGVNNl.js";import"./index-CUPPTFrk.js";import"./index-_TuFAVUo.js";import"./chartDataContext-CppsAYpw.js";import"./RechartsWrapper-Dv1VfJqu.js";import"./axisSelectors-ukH921Af.js";import"./redux-toolkit.esm-A9wJ7wKk.js";import"./viewport-Ck7mhuvb.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-L2x6_Pra.js";import"./index-CC313Eci.js";import"./renderedTicksSlice-BiLwU9cf.js";import"./index-BSJrL8lI.js";import"./fillDefinitions-dhgs_pBV.js";import"./zoomAnimationRegistry-PyuO3N-a.js";import"./getTicks-CF59rqEw.js";import"./CategoricalChart-ebC7-OKb.js";import"./CartesianChart-DdtEYs0f.js";import"./once-Cymp7K-m.js";import"./Curve-CQuoN38e.js";import"./types-CjZZ-sAz.js";import"./step-BereEEdC.js";import"./path-BBMZd4YL.js";import"./useAnimationId-BvzP2p5N.js";import"./dataEntryStyles-DqI9p5bV.js";import"./Label-CCE1kSlf.js";import"./ActivePoints-BATfdKV7.js";import"./Dot-CziHc4Bt.js";import"./Symbols-DHU-BpkM.js";import"./symbol-Bk7BpuwY.js";import"./activeStyles-CnGjfdnZ.js";import"./ErrorBarContext-KpvStwZk.js";import"./SetGraphicalItem-Bb45b0k6.js";import"./useIsDotOffScreen-C9BBT2Kr.js";import"./ActiveShapeUtils-DyREu9gi.js";import"./useEffectiveDataKey-CMg-fH27.js";import"./CartesianScaleHelper-C9Oze4oB.js";import"./CartesianAxis-ChcaLfQk.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-DbzAvT8K.js";import"./Rectangle-BXn1bn4B.js";import"./util-Dxo8gN5i.js";import"./Sector-DSfzdrlr.js";const je={component:s},a={render:u=>{const[l,h]=g.useState(2),[y,k]=g.useState(5);return e.createElement(e.Fragment,null,e.createElement(B,{width:"100%",height:400},e.createElement(p,{data:c},e.createElement(t,{dataKey:"uv",isAnimationActive:!1}),e.createElement(s,{startIndex:l,endIndex:y,onChange:r=>{k(r.endIndex),h(r.startIndex)},alwaysShowText:!0}))),e.createElement("input",{type:"number","aria-label":"startIndex",value:l,onChange:r=>{const n=Number(r.target.value);Number.isInteger(n)&&h(n)}}),e.createElement("input",{"aria-label":"endIndex",value:y,onChange:r=>{const n=Number(r.target.value);Number.isInteger(n)&&k(n)}}))}},o={render:u=>e.createElement(p,{width:600,height:300,data:c,margin:{top:0,right:0,left:0,bottom:0}},e.createElement(S,{dataKey:"name"}),e.createElement(A,null),e.createElement(d,{strokeDasharray:"3 3"}),e.createElement(R,null),e.createElement(t,{type:"monotone",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8}}),e.createElement(t,{type:"monotone",dataKey:"uv",stroke:"#82ca9d"}),e.createElement(m,{stroke:"red",strokeOpacity:"red",strokeWidth:3,strokeLinecap:"round",y:1e3}),e.createElement(s,{dataKey:"name"},e.createElement(D,null,e.createElement(m,{key:"test",stroke:"red",strokeOpacity:"red",strokeWidth:3,strokeLinecap:"round",y:1e3}),e.createElement(d,{strokeDasharray:"1 1",verticalPoints:[10,20,30],horizontalPoints:[10,20,30]}),e.createElement(t,{type:"monotone",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8}}),e.createElement(t,{type:"monotone",dataKey:"uv",stroke:"#82ca9d"}))),e.createElement(w,null))},i={render:u=>e.createElement(p,{width:600,height:300,data:c},e.createElement(s,null,e.createElement(D,null,e.createElement(m,{key:"test",stroke:"red",strokeOpacity:"red",strokeWidth:3,strokeLinecap:"round",y:1e3}),e.createElement(d,{strokeDasharray:"1 1",verticalPoints:[10,20,30],horizontalPoints:[10,20,30]}),e.createElement(t,{type:"monotone",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8}}),e.createElement(t,{type:"monotone",dataKey:"uv",stroke:"#82ca9d"}))))},qe=["ControlledBrush","PanoramicBrush","NoChartBrush"];var v,C,x;a.parameters={...a.parameters,docs:{...(v=a.parameters)==null?void 0:v.docs,source:{originalSource:`{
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

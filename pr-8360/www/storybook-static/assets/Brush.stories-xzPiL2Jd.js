import{r as g,R as e}from"./iframe-DqraAks0.js";import{B as i}from"./Brush-BuinRsC9.js";import{R as B}from"./zIndexSlice-Blm_TMyY.js";import{C as p}from"./ComposedChart-BroEZQ5h.js";import{p as c}from"./Page-Cj8EiXz7.js";import{L as t}from"./Line-tS9Ym6mJ.js";import{L as D}from"./LineChart-DfYzHHKp.js";import{R as m}from"./ReferenceLine-DxpBpF0K.js";import{C as d}from"./CartesianGrid-BM5sCUyG.js";import{X as S}from"./XAxis-BaHsHYrq.js";import{Y as A}from"./YAxis-Sz-nzPbf.js";import{L as R}from"./Legend-D-s3RNSq.js";import{T as w}from"./Tooltip-D6OkLVAJ.js";import"./preload-helper-Dp1pzeXC.js";import"./Layer-DYgzFuoi.js";import"./resolveDefaultProps-BYeVhfqY.js";import"./get-CjriyByo.js";import"./Text-ClL5fwSz.js";import"./ZIndexLayer-DbjhYGjQ.js";import"./index-EfD0OZZ3.js";import"./index-lcLgT5Pq.js";import"./chartDataContext-BfFCUtRM.js";import"./axisSelectors-CCC7Hu4e.js";import"./redux-toolkit.esm-iTSD1S56.js";import"./polarAxisSelectors-zGlp8wDm.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-CDqYoIuw.js";import"./RechartsWrapper-obOlEuH2.js";import"./index-CGgMeqnx.js";import"./index-wujzHMhW.js";import"./renderedTicksSlice-T37M37la.js";import"./index-BL5q_wRP.js";import"./fillDefinitions-CcoJm0Cm.js";import"./CartesianChart-CRRmmOyH.js";import"./CategoricalChart-C9Jr0po6.js";import"./getRadiusAndStrokeWidthFromDot-B8st42hi.js";import"./Curve-BF3F2Ocn.js";import"./types-CDRKulwp.js";import"./step-CdB-OfyY.js";import"./path-BBMZd4YL.js";import"./dataEntryStyles-Caawyse6.js";import"./Label-E2PT4LoH.js";import"./ActivePoints-BioT8tD1.js";import"./Dot-B1niXcDT.js";import"./activeStyles-BnxtKS62.js";import"./useAnimationId-Cqt5VAhB.js";import"./Symbols-CsBfR5ZX.js";import"./symbol-WssPSgRy.js";import"./ErrorBarContext-zYSdp-PI.js";import"./SetGraphicalItem-CbJsD981.js";import"./ActiveShapeUtils-tWE7BpBW.js";import"./useEffectiveDataKey-UGm--J5I.js";import"./CartesianAxis-DT-iLkka.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./CartesianScaleHelper-C9Oze4oB.js";import"./getUniqPayload-CzkU1kcK.js";import"./uniqBy-BpR5eiuS.js";import"./iteratee-ip89NToz.js";import"./isArguments-yB-y1yaH.js";import"./Cross-iurCX7jy.js";import"./Rectangle-Cy2vL_4l.js";import"./util-Dxo8gN5i.js";import"./Sector-CKn-X8Al.js";const Fe={component:i},a={render:u=>{const[l,h]=g.useState(2),[y,k]=g.useState(5);return e.createElement(e.Fragment,null,e.createElement(B,{width:"100%",height:400},e.createElement(p,{data:c},e.createElement(t,{dataKey:"uv",isAnimationActive:!1}),e.createElement(i,{startIndex:l,endIndex:y,onChange:r=>{k(r.endIndex),h(r.startIndex)},alwaysShowText:!0}))),e.createElement("input",{type:"number","aria-label":"startIndex",value:l,onChange:r=>{const n=Number(r.target.value);Number.isInteger(n)&&h(n)}}),e.createElement("input",{"aria-label":"endIndex",value:y,onChange:r=>{const n=Number(r.target.value);Number.isInteger(n)&&k(n)}}))}},o={render:u=>e.createElement(p,{width:600,height:300,data:c,margin:{top:0,right:0,left:0,bottom:0}},e.createElement(S,{dataKey:"name"}),e.createElement(A,null),e.createElement(d,{strokeDasharray:"3 3"}),e.createElement(R,null),e.createElement(t,{type:"monotone",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8}}),e.createElement(t,{type:"monotone",dataKey:"uv",stroke:"#82ca9d"}),e.createElement(m,{stroke:"red",strokeOpacity:"red",strokeWidth:3,strokeLinecap:"round",y:1e3}),e.createElement(i,{dataKey:"name"},e.createElement(D,null,e.createElement(m,{key:"test",stroke:"red",strokeOpacity:"red",strokeWidth:3,strokeLinecap:"round",y:1e3}),e.createElement(d,{strokeDasharray:"1 1",verticalPoints:[10,20,30],horizontalPoints:[10,20,30]}),e.createElement(t,{type:"monotone",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8}}),e.createElement(t,{type:"monotone",dataKey:"uv",stroke:"#82ca9d"}))),e.createElement(w,null))},s={render:u=>e.createElement(p,{width:600,height:300,data:c},e.createElement(i,null,e.createElement(D,null,e.createElement(m,{key:"test",stroke:"red",strokeOpacity:"red",strokeWidth:3,strokeLinecap:"round",y:1e3}),e.createElement(d,{strokeDasharray:"1 1",verticalPoints:[10,20,30],horizontalPoints:[10,20,30]}),e.createElement(t,{type:"monotone",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8}}),e.createElement(t,{type:"monotone",dataKey:"uv",stroke:"#82ca9d"}))))},je=["ControlledBrush","PanoramicBrush","NoChartBrush"];var v,C,x;a.parameters={...a.parameters,docs:{...(v=a.parameters)==null?void 0:v.docs,source:{originalSource:`{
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
}`,...(f=(I=o.parameters)==null?void 0:I.docs)==null?void 0:f.source}}};var L,b,K;s.parameters={...s.parameters,docs:{...(L=s.parameters)==null?void 0:L.docs,source:{originalSource:`{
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
}`,...(K=(b=s.parameters)==null?void 0:b.docs)==null?void 0:K.source}}};export{a as ControlledBrush,s as NoChartBrush,o as PanoramicBrush,je as __namedExportsOrder,Fe as default};

import{r as g,R as e}from"./iframe-DKHvUdoo.js";import{B as s}from"./Brush-CIOxKpYV.js";import{R as B}from"./zIndexSlice-Dqc8ejOg.js";import{C as p}from"./ComposedChart-CzLjwplh.js";import{p as c}from"./Page-Cj8EiXz7.js";import{L as t}from"./Line-IhvL1hNT.js";import{L as D}from"./LineChart-6LO4xthm.js";import{R as m}from"./ReferenceLine-OQrLt0RW.js";import{C as d}from"./CartesianGrid-Drs4vNqU.js";import{X as S}from"./XAxis-s4tpgkls.js";import{Y as A}from"./YAxis-BGfcY9b6.js";import{L as R}from"./Legend-Civ3-gMR.js";import{T as w}from"./Tooltip-CQnKSnB6.js";import"./preload-helper-Dp1pzeXC.js";import"./Layer-9DOU7S1-.js";import"./resolveDefaultProps-D8A4RDoi.js";import"./get-DkFe6FfX.js";import"./Text-C4u3QOcr.js";import"./ZIndexLayer-BFlquoP7.js";import"./index-DjMRhHSR.js";import"./index-Ct3VeI2H.js";import"./chartDataContext-VyTg330r.js";import"./RechartsWrapper-CtcNwQtM.js";import"./axisSelectors-n76b2JY1.js";import"./redux-toolkit.esm-BN5qzxzM.js";import"./viewport-D_gjDqDo.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-CwuQLx6h.js";import"./index-04Yn_JrK.js";import"./renderedTicksSlice-68GQ9tSi.js";import"./index--YR6MJbv.js";import"./fillDefinitions-BEh7Z2kv.js";import"./zoomAnimationRegistry-Cl01_Agu.js";import"./getTicks-qUU0jrDV.js";import"./CategoricalChart-CHYKyhXr.js";import"./CartesianChart-dqrmwCbb.js";import"./once-Cymp7K-m.js";import"./Curve-Dpff-F4o.js";import"./types-DXlEpXQg.js";import"./step-oXDK_IO0.js";import"./path-BBMZd4YL.js";import"./useAnimationId-BaAuwR9k.js";import"./dataEntryStyles-BpJ6m5nT.js";import"./Label-VuGrtqZg.js";import"./ActivePoints-D-pnh7tE.js";import"./Dot-D0kHgRbp.js";import"./Symbols-BVVdmBB_.js";import"./symbol-DTDPHrPA.js";import"./activeStyles-Dk15vKRI.js";import"./ErrorBarContext-BWbLXZL0.js";import"./SetGraphicalItem-BAY-wXNw.js";import"./useIsDotOffScreen-BynIG1L_.js";import"./ActiveShapeUtils-CUIY_ln-.js";import"./useEffectiveDataKey-Vn8zYJlC.js";import"./CartesianScaleHelper-C9Oze4oB.js";import"./CartesianAxis-UE_degwi.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-Bbbyzgge.js";import"./Rectangle-AXEoGgo-.js";import"./util-Dxo8gN5i.js";import"./Sector-Dub1Bs6_.js";const je={component:s},a={render:u=>{const[l,h]=g.useState(2),[y,k]=g.useState(5);return e.createElement(e.Fragment,null,e.createElement(B,{width:"100%",height:400},e.createElement(p,{data:c},e.createElement(t,{dataKey:"uv",isAnimationActive:!1}),e.createElement(s,{startIndex:l,endIndex:y,onChange:r=>{k(r.endIndex),h(r.startIndex)},alwaysShowText:!0}))),e.createElement("input",{type:"number","aria-label":"startIndex",value:l,onChange:r=>{const n=Number(r.target.value);Number.isInteger(n)&&h(n)}}),e.createElement("input",{"aria-label":"endIndex",value:y,onChange:r=>{const n=Number(r.target.value);Number.isInteger(n)&&k(n)}}))}},o={render:u=>e.createElement(p,{width:600,height:300,data:c,margin:{top:0,right:0,left:0,bottom:0}},e.createElement(S,{dataKey:"name"}),e.createElement(A,null),e.createElement(d,{strokeDasharray:"3 3"}),e.createElement(R,null),e.createElement(t,{type:"monotone",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8}}),e.createElement(t,{type:"monotone",dataKey:"uv",stroke:"#82ca9d"}),e.createElement(m,{stroke:"red",strokeOpacity:"red",strokeWidth:3,strokeLinecap:"round",y:1e3}),e.createElement(s,{dataKey:"name"},e.createElement(D,null,e.createElement(m,{key:"test",stroke:"red",strokeOpacity:"red",strokeWidth:3,strokeLinecap:"round",y:1e3}),e.createElement(d,{strokeDasharray:"1 1",verticalPoints:[10,20,30],horizontalPoints:[10,20,30]}),e.createElement(t,{type:"monotone",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8}}),e.createElement(t,{type:"monotone",dataKey:"uv",stroke:"#82ca9d"}))),e.createElement(w,null))},i={render:u=>e.createElement(p,{width:600,height:300,data:c},e.createElement(s,null,e.createElement(D,null,e.createElement(m,{key:"test",stroke:"red",strokeOpacity:"red",strokeWidth:3,strokeLinecap:"round",y:1e3}),e.createElement(d,{strokeDasharray:"1 1",verticalPoints:[10,20,30],horizontalPoints:[10,20,30]}),e.createElement(t,{type:"monotone",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8}}),e.createElement(t,{type:"monotone",dataKey:"uv",stroke:"#82ca9d"}))))},qe=["ControlledBrush","PanoramicBrush","NoChartBrush"];var v,C,x;a.parameters={...a.parameters,docs:{...(v=a.parameters)==null?void 0:v.docs,source:{originalSource:`{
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

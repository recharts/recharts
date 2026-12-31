import{r as g,R as e}from"./iframe-Dw8bzkSQ.js";import{B as s}from"./Brush-Bp0OGD5O.js";import{R as B}from"./zIndexSlice-DrjTJiM9.js";import{C as p}from"./ComposedChart-DIj5YIML.js";import{p as c}from"./Page-Cj8EiXz7.js";import{L as t}from"./Line-DOwKaaA5.js";import{L as D}from"./LineChart-Dpcgt_u1.js";import{R as m}from"./ReferenceLine-DqeC6tFr.js";import{C as d}from"./CartesianGrid-CcUHZoYe.js";import{X as S}from"./XAxis-DAILV4nG.js";import{Y as A}from"./YAxis-cFeiFEv1.js";import{L as R}from"./Legend-fIqTEQ9M.js";import{T as w}from"./Tooltip-CjGj5gi7.js";import"./preload-helper-Dp1pzeXC.js";import"./Layer-wpvEyzub.js";import"./resolveDefaultProps-DMXPRck4.js";import"./get-DkFe6FfX.js";import"./Text-BD7rD0LV.js";import"./ZIndexLayer-Bc5IEwAB.js";import"./index-BXVUeLCq.js";import"./index-uuIs1xZ4.js";import"./chartDataContext-CW-sKWzs.js";import"./RechartsWrapper-diq01je9.js";import"./axisSelectors-KCwYuGJx.js";import"./redux-toolkit.esm-Dd-zKfUs.js";import"./viewport-rLv-xDZ0.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-YHS7---P.js";import"./index-DXokI6Tq.js";import"./renderedTicksSlice-DQKdu_17.js";import"./index-CgkXX_8I.js";import"./fillDefinitions-DR4C8lcF.js";import"./zoomAnimationRegistry-CG3cc9yK.js";import"./getTicks-fDcik3lS.js";import"./CategoricalChart-Dy915mOt.js";import"./CartesianChart-DDJiaTaH.js";import"./once-Cymp7K-m.js";import"./Curve-8MNNaZ6B.js";import"./types-BWaKHFg9.js";import"./step-DtX0Eu8y.js";import"./path-BBMZd4YL.js";import"./useAnimationId-BmgJ-n0X.js";import"./dataEntryStyles-BXFQXUYy.js";import"./Label-Bv59mBZH.js";import"./ActivePoints-DwTSElfA.js";import"./Dot-DEcd47wF.js";import"./Symbols-Db6bYi68.js";import"./symbol-0gFicM1g.js";import"./activeStyles-CMN4GWaI.js";import"./ErrorBarContext-Dn90pPJp.js";import"./SetGraphicalItem-KhHlDeRn.js";import"./useIsDotOffScreen-BV-aPgv3.js";import"./ActiveShapeUtils-D02Sh-hE.js";import"./useEffectiveDataKey-e1WTRTge.js";import"./CartesianScaleHelper-C9Oze4oB.js";import"./CartesianAxis-Bd_bIwps.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-DJJPhZaE.js";import"./Rectangle-TLEHolbl.js";import"./util-Dxo8gN5i.js";import"./Sector-BMw8hCrJ.js";const je={component:s},a={render:u=>{const[l,h]=g.useState(2),[y,k]=g.useState(5);return e.createElement(e.Fragment,null,e.createElement(B,{width:"100%",height:400},e.createElement(p,{data:c},e.createElement(t,{dataKey:"uv",isAnimationActive:!1}),e.createElement(s,{startIndex:l,endIndex:y,onChange:r=>{k(r.endIndex),h(r.startIndex)},alwaysShowText:!0}))),e.createElement("input",{type:"number","aria-label":"startIndex",value:l,onChange:r=>{const n=Number(r.target.value);Number.isInteger(n)&&h(n)}}),e.createElement("input",{"aria-label":"endIndex",value:y,onChange:r=>{const n=Number(r.target.value);Number.isInteger(n)&&k(n)}}))}},o={render:u=>e.createElement(p,{width:600,height:300,data:c,margin:{top:0,right:0,left:0,bottom:0}},e.createElement(S,{dataKey:"name"}),e.createElement(A,null),e.createElement(d,{strokeDasharray:"3 3"}),e.createElement(R,null),e.createElement(t,{type:"monotone",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8}}),e.createElement(t,{type:"monotone",dataKey:"uv",stroke:"#82ca9d"}),e.createElement(m,{stroke:"red",strokeOpacity:"red",strokeWidth:3,strokeLinecap:"round",y:1e3}),e.createElement(s,{dataKey:"name"},e.createElement(D,null,e.createElement(m,{key:"test",stroke:"red",strokeOpacity:"red",strokeWidth:3,strokeLinecap:"round",y:1e3}),e.createElement(d,{strokeDasharray:"1 1",verticalPoints:[10,20,30],horizontalPoints:[10,20,30]}),e.createElement(t,{type:"monotone",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8}}),e.createElement(t,{type:"monotone",dataKey:"uv",stroke:"#82ca9d"}))),e.createElement(w,null))},i={render:u=>e.createElement(p,{width:600,height:300,data:c},e.createElement(s,null,e.createElement(D,null,e.createElement(m,{key:"test",stroke:"red",strokeOpacity:"red",strokeWidth:3,strokeLinecap:"round",y:1e3}),e.createElement(d,{strokeDasharray:"1 1",verticalPoints:[10,20,30],horizontalPoints:[10,20,30]}),e.createElement(t,{type:"monotone",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8}}),e.createElement(t,{type:"monotone",dataKey:"uv",stroke:"#82ca9d"}))))},qe=["ControlledBrush","PanoramicBrush","NoChartBrush"];var v,C,x;a.parameters={...a.parameters,docs:{...(v=a.parameters)==null?void 0:v.docs,source:{originalSource:`{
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

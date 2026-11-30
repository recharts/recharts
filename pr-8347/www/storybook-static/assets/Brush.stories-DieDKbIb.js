import{r as g,R as e}from"./iframe-DCEFe9RD.js";import{B as i}from"./Brush-ByydI8vE.js";import{R as B}from"./zIndexSlice-BTJnuKlh.js";import{C as p}from"./ComposedChart-CKh0S26y.js";import{p as c}from"./Page-Cj8EiXz7.js";import{L as t}from"./Line-Ddx2qC7x.js";import{L as D}from"./LineChart-CQHOPLOn.js";import{R as m}from"./ReferenceLine-C5PEIrnl.js";import{C as d}from"./CartesianGrid-BW0SVqgg.js";import{X as S}from"./XAxis-Dh01aYO6.js";import{Y as A}from"./YAxis-i6QZatNN.js";import{L as R}from"./Legend-BNU0RAvZ.js";import{T as w}from"./Tooltip-B7vo3QN3.js";import"./preload-helper-Dp1pzeXC.js";import"./Layer-B8xs5iP8.js";import"./resolveDefaultProps-BCJCHL4U.js";import"./get-CjriyByo.js";import"./Text-JRGh9dBB.js";import"./ZIndexLayer-h_LpJE1w.js";import"./index-C1wvelz1.js";import"./index-aLo4InKV.js";import"./chartDataContext-DAWe3a3F.js";import"./axisSelectors-ASFTPRoA.js";import"./redux-toolkit.esm-C2CGH8IU.js";import"./polarAxisSelectors-B1VmFZi2.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-C46jlwvg.js";import"./RechartsWrapper-Bx6m789_.js";import"./index-Mq8agWn6.js";import"./index-CoBLRkhD.js";import"./renderedTicksSlice-D91fE4R5.js";import"./index-CqeH6OiF.js";import"./fillDefinitions-DLGVR6nu.js";import"./CartesianChart-D9GKGATX.js";import"./CategoricalChart-JPwozMpJ.js";import"./getRadiusAndStrokeWidthFromDot-Ca6Od5P0.js";import"./Curve-DqruI23d.js";import"./types-B_wT6B8A.js";import"./step--DuUXDhh.js";import"./path-BBMZd4YL.js";import"./dataEntryStyles-lOL7NVkJ.js";import"./Label-2yaQ3wf-.js";import"./ActivePoints-Dgmg1MDI.js";import"./Dot-BOjD-lCu.js";import"./activeStyles-DBmZ4PcW.js";import"./useAnimationId-CIU2VcQU.js";import"./Symbols-oKkoNcZl.js";import"./symbol-lgpNUWhc.js";import"./ErrorBarContext-CZ9dHGO8.js";import"./SetGraphicalItem-9--k9baN.js";import"./ActiveShapeUtils-DZCKH5FD.js";import"./useEffectiveDataKey-B-c66m59.js";import"./CartesianAxis-r3vUqIgQ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./CartesianScaleHelper-C9Oze4oB.js";import"./getUniqPayload-BFoXKcmg.js";import"./uniqBy-DI99KRwV.js";import"./iteratee-Bh9sbruO.js";import"./isArguments-yB-y1yaH.js";import"./Cross-Dt15IIa5.js";import"./Rectangle-BXz-FoHe.js";import"./util-Dxo8gN5i.js";import"./Sector-DC327ZBS.js";const Fe={component:i},a={render:u=>{const[l,h]=g.useState(2),[y,k]=g.useState(5);return e.createElement(e.Fragment,null,e.createElement(B,{width:"100%",height:400},e.createElement(p,{data:c},e.createElement(t,{dataKey:"uv",isAnimationActive:!1}),e.createElement(i,{startIndex:l,endIndex:y,onChange:r=>{k(r.endIndex),h(r.startIndex)},alwaysShowText:!0}))),e.createElement("input",{type:"number","aria-label":"startIndex",value:l,onChange:r=>{const n=Number(r.target.value);Number.isInteger(n)&&h(n)}}),e.createElement("input",{"aria-label":"endIndex",value:y,onChange:r=>{const n=Number(r.target.value);Number.isInteger(n)&&k(n)}}))}},o={render:u=>e.createElement(p,{width:600,height:300,data:c,margin:{top:0,right:0,left:0,bottom:0}},e.createElement(S,{dataKey:"name"}),e.createElement(A,null),e.createElement(d,{strokeDasharray:"3 3"}),e.createElement(R,null),e.createElement(t,{type:"monotone",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8}}),e.createElement(t,{type:"monotone",dataKey:"uv",stroke:"#82ca9d"}),e.createElement(m,{stroke:"red",strokeOpacity:"red",strokeWidth:3,strokeLinecap:"round",y:1e3}),e.createElement(i,{dataKey:"name"},e.createElement(D,null,e.createElement(m,{key:"test",stroke:"red",strokeOpacity:"red",strokeWidth:3,strokeLinecap:"round",y:1e3}),e.createElement(d,{strokeDasharray:"1 1",verticalPoints:[10,20,30],horizontalPoints:[10,20,30]}),e.createElement(t,{type:"monotone",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8}}),e.createElement(t,{type:"monotone",dataKey:"uv",stroke:"#82ca9d"}))),e.createElement(w,null))},s={render:u=>e.createElement(p,{width:600,height:300,data:c},e.createElement(i,null,e.createElement(D,null,e.createElement(m,{key:"test",stroke:"red",strokeOpacity:"red",strokeWidth:3,strokeLinecap:"round",y:1e3}),e.createElement(d,{strokeDasharray:"1 1",verticalPoints:[10,20,30],horizontalPoints:[10,20,30]}),e.createElement(t,{type:"monotone",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8}}),e.createElement(t,{type:"monotone",dataKey:"uv",stroke:"#82ca9d"}))))},je=["ControlledBrush","PanoramicBrush","NoChartBrush"];var v,C,x;a.parameters={...a.parameters,docs:{...(v=a.parameters)==null?void 0:v.docs,source:{originalSource:`{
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

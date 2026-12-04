import{r as g,R as e}from"./iframe-BETZ-4D7.js";import{B as s}from"./Brush-DAatpYxB.js";import{R as B}from"./zIndexSlice-BOeEsBnV.js";import{C as p}from"./ComposedChart-UvkZD9Dp.js";import{p as c}from"./Page-Cj8EiXz7.js";import{L as t}from"./Line-BKrnAdRS.js";import{L as D}from"./LineChart-C-wrjBco.js";import{R as m}from"./ReferenceLine-SkHwxQtZ.js";import{C as d}from"./CartesianGrid-CYMoG3a-.js";import{X as S}from"./XAxis-BTWvYAqE.js";import{Y as A}from"./YAxis-jq8bb0Db.js";import{L as R}from"./Legend-BIyjgwcY.js";import{T as w}from"./Tooltip-BfymMNUa.js";import"./preload-helper-Dp1pzeXC.js";import"./Layer-C-T6VoOK.js";import"./resolveDefaultProps-DqedlNHT.js";import"./get-cmkoey9f.js";import"./Text-gQtP3sNl.js";import"./ZIndexLayer-C12PxuCQ.js";import"./index-DaRVNCLt.js";import"./index-RT45CNzV.js";import"./chartDataContext-C9hBMRwd.js";import"./axisSelectors-Boajpc54.js";import"./redux-toolkit.esm-Cd7PqgS1.js";import"./polarAxisSelectors-C8XZUEjR.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-g4so6C3-.js";import"./RechartsWrapper-Cjcenyeu.js";import"./index-CBBoO21h.js";import"./index-BKRWBsbj.js";import"./renderedTicksSlice-BcBUcGqA.js";import"./index-CWRBidZ4.js";import"./fillDefinitions-BdxUoody.js";import"./CartesianChart-CEUOVzVo.js";import"./CategoricalChart-vVN2z9as.js";import"./getRadiusAndStrokeWidthFromDot-jphEXmAy.js";import"./Curve-CpMTRXJ0.js";import"./types-Bd0hww1r.js";import"./step-DExBlXFX.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-v1jHfdpn.js";import"./dataEntryStyles-hiBXH3OP.js";import"./Label-CftczS_2.js";import"./ActivePoints-BlRMrI1X.js";import"./Dot-C2wwt_Jh.js";import"./activeStyles-BsKjF71r.js";import"./useAnimationId-Drd9Mgqp.js";import"./Symbols-DrwBLf5H.js";import"./symbol-BRunmGDx.js";import"./ErrorBarContext-4IKFVXbf.js";import"./SetGraphicalItem-CQPdGBRE.js";import"./ActiveShapeUtils-f-k8sU8F.js";import"./useEffectiveDataKey-4xwfHtbi.js";import"./CartesianAxis-ZWydlSpG.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./CartesianScaleHelper-C9Oze4oB.js";import"./getUniqPayload-DnzsmcEu.js";import"./uniqBy-Db6rs8R9.js";import"./iteratee-GqV7xrrs.js";import"./isArguments-D_mRQkS-.js";import"./Cross-BxTl3boG.js";import"./Rectangle-ChTNBHyT.js";import"./util-Dxo8gN5i.js";import"./Sector-D1vRb7IX.js";const je={component:s},a={render:u=>{const[l,h]=g.useState(2),[y,k]=g.useState(5);return e.createElement(e.Fragment,null,e.createElement(B,{width:"100%",height:400},e.createElement(p,{data:c},e.createElement(t,{dataKey:"uv",isAnimationActive:!1}),e.createElement(s,{startIndex:l,endIndex:y,onChange:r=>{k(r.endIndex),h(r.startIndex)},alwaysShowText:!0}))),e.createElement("input",{type:"number","aria-label":"startIndex",value:l,onChange:r=>{const n=Number(r.target.value);Number.isInteger(n)&&h(n)}}),e.createElement("input",{"aria-label":"endIndex",value:y,onChange:r=>{const n=Number(r.target.value);Number.isInteger(n)&&k(n)}}))}},o={render:u=>e.createElement(p,{width:600,height:300,data:c,margin:{top:0,right:0,left:0,bottom:0}},e.createElement(S,{dataKey:"name"}),e.createElement(A,null),e.createElement(d,{strokeDasharray:"3 3"}),e.createElement(R,null),e.createElement(t,{type:"monotone",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8}}),e.createElement(t,{type:"monotone",dataKey:"uv",stroke:"#82ca9d"}),e.createElement(m,{stroke:"red",strokeOpacity:"red",strokeWidth:3,strokeLinecap:"round",y:1e3}),e.createElement(s,{dataKey:"name"},e.createElement(D,null,e.createElement(m,{key:"test",stroke:"red",strokeOpacity:"red",strokeWidth:3,strokeLinecap:"round",y:1e3}),e.createElement(d,{strokeDasharray:"1 1",verticalPoints:[10,20,30],horizontalPoints:[10,20,30]}),e.createElement(t,{type:"monotone",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8}}),e.createElement(t,{type:"monotone",dataKey:"uv",stroke:"#82ca9d"}))),e.createElement(w,null))},i={render:u=>e.createElement(p,{width:600,height:300,data:c},e.createElement(s,null,e.createElement(D,null,e.createElement(m,{key:"test",stroke:"red",strokeOpacity:"red",strokeWidth:3,strokeLinecap:"round",y:1e3}),e.createElement(d,{strokeDasharray:"1 1",verticalPoints:[10,20,30],horizontalPoints:[10,20,30]}),e.createElement(t,{type:"monotone",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8}}),e.createElement(t,{type:"monotone",dataKey:"uv",stroke:"#82ca9d"}))))},qe=["ControlledBrush","PanoramicBrush","NoChartBrush"];var v,C,x;a.parameters={...a.parameters,docs:{...(v=a.parameters)==null?void 0:v.docs,source:{originalSource:`{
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

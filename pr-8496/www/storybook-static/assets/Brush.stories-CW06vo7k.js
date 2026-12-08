import{r as g,R as e}from"./iframe-DMakdxM6.js";import{B as i}from"./Brush-BgBOvGzR.js";import{R as B}from"./zIndexSlice-DeJ7FYpI.js";import{C as p}from"./ComposedChart-CQO4yAki.js";import{p as c}from"./Page-Cj8EiXz7.js";import{L as t}from"./Line-Cbb25NFD.js";import{L as D}from"./LineChart-AoXF82LR.js";import{R as m}from"./ReferenceLine-CZqXfCn-.js";import{C as d}from"./CartesianGrid-QcdaU7w6.js";import{X as S}from"./XAxis-DFsSEinm.js";import{Y as A}from"./YAxis-BwLFi944.js";import{L as R}from"./Legend-VcFFB0VA.js";import{T as w}from"./Tooltip-9dCPL_9V.js";import"./preload-helper-Dp1pzeXC.js";import"./Layer-BJWww1dk.js";import"./resolveDefaultProps-BuhghYSj.js";import"./get-cmkoey9f.js";import"./Text-t0zdh4mb.js";import"./ZIndexLayer-BqYQk_Ku.js";import"./index-BQRSkjZp.js";import"./index-D2qlnCo4.js";import"./chartDataContext-CKUis0wb.js";import"./axisSelectors-WENo5QRp.js";import"./redux-toolkit.esm-CyUdSqiu.js";import"./polarAxisSelectors-B5SFTKLF.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BtrbAHDc.js";import"./RechartsWrapper-Q5H2VfGH.js";import"./index-B6sUmlMp.js";import"./index-BOWB3x8a.js";import"./renderedTicksSlice-ChPqYYEo.js";import"./index-h0lwOxU2.js";import"./fillDefinitions-CM3HltFv.js";import"./CartesianChart-D3X3ztKr.js";import"./CategoricalChart-CMDkm3bl.js";import"./getRadiusAndStrokeWidthFromDot-CB5UzGXw.js";import"./Curve-CVhUD5lD.js";import"./types-CgcVjWWX.js";import"./step-BrS8ovYF.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-Bf1ZBEbX.js";import"./dataEntryStyles-CEhvDXDn.js";import"./Label-ClCST0FP.js";import"./ActivePoints-B5uaTGMk.js";import"./Dot-B4UYRBmx.js";import"./activeStyles-Dxlfootc.js";import"./useAnimationId-b11mOlDh.js";import"./Symbols-DZt94rYS.js";import"./symbol-vAuKqaSP.js";import"./ErrorBarContext-CwXVfrT9.js";import"./SetGraphicalItem-DjsQrZIo.js";import"./ActiveShapeUtils-Bo4Aw0tR.js";import"./useEffectiveDataKey-ChzkFvqQ.js";import"./CartesianAxis-DryXgfbf.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./CartesianScaleHelper-C9Oze4oB.js";import"./getUniqPayload-Cf_Vo_vQ.js";import"./uniqBy-BEEJzgsj.js";import"./iteratee-C_e9uSak.js";import"./isArguments-CWbf9ZD-.js";import"./Cross-DJdORGww.js";import"./Rectangle-Dhls8Aqj.js";import"./util-Dxo8gN5i.js";import"./Sector-CpoFXCCB.js";const Fe={component:i},a={render:u=>{const[l,h]=g.useState(2),[y,k]=g.useState(5);return e.createElement(e.Fragment,null,e.createElement(B,{width:"100%",height:400},e.createElement(p,{data:c},e.createElement(t,{dataKey:"uv",isAnimationActive:!1}),e.createElement(i,{startIndex:l,endIndex:y,onChange:r=>{k(r.endIndex),h(r.startIndex)},alwaysShowText:!0}))),e.createElement("input",{type:"number","aria-label":"startIndex",value:l,onChange:r=>{const n=Number(r.target.value);Number.isInteger(n)&&h(n)}}),e.createElement("input",{"aria-label":"endIndex",value:y,onChange:r=>{const n=Number(r.target.value);Number.isInteger(n)&&k(n)}}))}},o={render:u=>e.createElement(p,{width:600,height:300,data:c,margin:{top:0,right:0,left:0,bottom:0}},e.createElement(S,{dataKey:"name"}),e.createElement(A,null),e.createElement(d,{strokeDasharray:"3 3"}),e.createElement(R,null),e.createElement(t,{type:"monotone",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8}}),e.createElement(t,{type:"monotone",dataKey:"uv",stroke:"#82ca9d"}),e.createElement(m,{stroke:"red",strokeOpacity:"red",strokeWidth:3,strokeLinecap:"round",y:1e3}),e.createElement(i,{dataKey:"name"},e.createElement(D,null,e.createElement(m,{key:"test",stroke:"red",strokeOpacity:"red",strokeWidth:3,strokeLinecap:"round",y:1e3}),e.createElement(d,{strokeDasharray:"1 1",verticalPoints:[10,20,30],horizontalPoints:[10,20,30]}),e.createElement(t,{type:"monotone",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8}}),e.createElement(t,{type:"monotone",dataKey:"uv",stroke:"#82ca9d"}))),e.createElement(w,null))},s={render:u=>e.createElement(p,{width:600,height:300,data:c},e.createElement(i,null,e.createElement(D,null,e.createElement(m,{key:"test",stroke:"red",strokeOpacity:"red",strokeWidth:3,strokeLinecap:"round",y:1e3}),e.createElement(d,{strokeDasharray:"1 1",verticalPoints:[10,20,30],horizontalPoints:[10,20,30]}),e.createElement(t,{type:"monotone",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8}}),e.createElement(t,{type:"monotone",dataKey:"uv",stroke:"#82ca9d"}))))},je=["ControlledBrush","PanoramicBrush","NoChartBrush"];var v,C,x;a.parameters={...a.parameters,docs:{...(v=a.parameters)==null?void 0:v.docs,source:{originalSource:`{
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

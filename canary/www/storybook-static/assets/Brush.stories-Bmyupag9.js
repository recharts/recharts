import{r as g,R as e}from"./iframe-Ci0SbxL1.js";import{B as i}from"./Brush-BhRsR2lD.js";import{R as B}from"./zIndexSlice-Dc5NTPb-.js";import{C as p}from"./ComposedChart-Bi835KLK.js";import{p as c}from"./Page-Cj8EiXz7.js";import{L as t}from"./Line-CfcDyQDZ.js";import{L as D}from"./LineChart-DLm5fxA9.js";import{R as m}from"./ReferenceLine-yDt7haCH.js";import{C as d}from"./CartesianGrid-CtE5LJFX.js";import{X as S}from"./XAxis-lXVpcdL_.js";import{Y as A}from"./YAxis-DrfK8opl.js";import{L as R}from"./Legend-XdJYVQLU.js";import{T as w}from"./Tooltip-Bq97AsGy.js";import"./preload-helper-Dp1pzeXC.js";import"./Layer-p1PR4-xs.js";import"./resolveDefaultProps-DlDdOAOd.js";import"./get-CjriyByo.js";import"./Text-sjIB-M7z.js";import"./ZIndexLayer-DBMKnfZP.js";import"./index-Bf9xwcAz.js";import"./index-CDaOesY1.js";import"./chartDataContext-BSNlWD0r.js";import"./axisSelectors-Icf_7UbH.js";import"./redux-toolkit.esm-Bwgt0U7_.js";import"./polarAxisSelectors-QgW26bOF.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-CJgxpDQ6.js";import"./RechartsWrapper-BbzhZTQk.js";import"./index-DQW2z4d_.js";import"./index-CMpX3R_8.js";import"./renderedTicksSlice-CtkpaDGd.js";import"./index-LfDdl98h.js";import"./fillDefinitions-CL0bqzBS.js";import"./CartesianChart-Ca9M-EjG.js";import"./CategoricalChart-BKLDMkO5.js";import"./getRadiusAndStrokeWidthFromDot-BpF3dnaX.js";import"./Curve-B9xjoc0g.js";import"./types-B-KzsPJL.js";import"./step-CabOX8bn.js";import"./path-BBMZd4YL.js";import"./dataEntryStyles-C_lEgU9m.js";import"./Label-BJgiJaqx.js";import"./ActivePoints-xVTFI9ma.js";import"./Dot-CiGWIWZx.js";import"./activeStyles-BRiCUxeh.js";import"./useAnimationId-DiF8E3eS.js";import"./Symbols-ClLVqWx0.js";import"./symbol-sbq98L93.js";import"./ErrorBarContext-FaOTdZHF.js";import"./SetGraphicalItem-DfXSrpOr.js";import"./ActiveShapeUtils-B6ie2uje.js";import"./useEffectiveDataKey-X6_5O-o9.js";import"./CartesianAxis-KXIh7UdN.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./CartesianScaleHelper-C9Oze4oB.js";import"./getUniqPayload-DpqffFFY.js";import"./uniqBy-BEGVuYzU.js";import"./iteratee-BVjn98sy.js";import"./isArguments-yB-y1yaH.js";import"./Cross-i7DLxXpI.js";import"./Rectangle-DFNtr00H.js";import"./util-Dxo8gN5i.js";import"./Sector-DceWDsUo.js";const Fe={component:i},a={render:u=>{const[l,h]=g.useState(2),[y,k]=g.useState(5);return e.createElement(e.Fragment,null,e.createElement(B,{width:"100%",height:400},e.createElement(p,{data:c},e.createElement(t,{dataKey:"uv",isAnimationActive:!1}),e.createElement(i,{startIndex:l,endIndex:y,onChange:r=>{k(r.endIndex),h(r.startIndex)},alwaysShowText:!0}))),e.createElement("input",{type:"number","aria-label":"startIndex",value:l,onChange:r=>{const n=Number(r.target.value);Number.isInteger(n)&&h(n)}}),e.createElement("input",{"aria-label":"endIndex",value:y,onChange:r=>{const n=Number(r.target.value);Number.isInteger(n)&&k(n)}}))}},o={render:u=>e.createElement(p,{width:600,height:300,data:c,margin:{top:0,right:0,left:0,bottom:0}},e.createElement(S,{dataKey:"name"}),e.createElement(A,null),e.createElement(d,{strokeDasharray:"3 3"}),e.createElement(R,null),e.createElement(t,{type:"monotone",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8}}),e.createElement(t,{type:"monotone",dataKey:"uv",stroke:"#82ca9d"}),e.createElement(m,{stroke:"red",strokeOpacity:"red",strokeWidth:3,strokeLinecap:"round",y:1e3}),e.createElement(i,{dataKey:"name"},e.createElement(D,null,e.createElement(m,{key:"test",stroke:"red",strokeOpacity:"red",strokeWidth:3,strokeLinecap:"round",y:1e3}),e.createElement(d,{strokeDasharray:"1 1",verticalPoints:[10,20,30],horizontalPoints:[10,20,30]}),e.createElement(t,{type:"monotone",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8}}),e.createElement(t,{type:"monotone",dataKey:"uv",stroke:"#82ca9d"}))),e.createElement(w,null))},s={render:u=>e.createElement(p,{width:600,height:300,data:c},e.createElement(i,null,e.createElement(D,null,e.createElement(m,{key:"test",stroke:"red",strokeOpacity:"red",strokeWidth:3,strokeLinecap:"round",y:1e3}),e.createElement(d,{strokeDasharray:"1 1",verticalPoints:[10,20,30],horizontalPoints:[10,20,30]}),e.createElement(t,{type:"monotone",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8}}),e.createElement(t,{type:"monotone",dataKey:"uv",stroke:"#82ca9d"}))))},je=["ControlledBrush","PanoramicBrush","NoChartBrush"];var v,C,x;a.parameters={...a.parameters,docs:{...(v=a.parameters)==null?void 0:v.docs,source:{originalSource:`{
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

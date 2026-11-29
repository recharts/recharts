import{r as g,R as e}from"./iframe-3Il-6EKV.js";import{B as i}from"./Brush-B-Wg0BhO.js";import{R as B}from"./zIndexSlice-R2GrKf5v.js";import{C as p}from"./ComposedChart-CxhFHeqT.js";import{p as c}from"./Page-Cj8EiXz7.js";import{L as t}from"./Line-C5lsXyt_.js";import{L as D}from"./LineChart-Ddigv07F.js";import{R as m}from"./ReferenceLine-CeMui1Is.js";import{C as d}from"./CartesianGrid-6XOmWfCo.js";import{X as S}from"./XAxis-DmILM4Ke.js";import{Y as A}from"./YAxis-DZOjuUN1.js";import{L as R}from"./Legend-CXTpRX7V.js";import{T as w}from"./Tooltip-DO-LWmLv.js";import"./preload-helper-Dp1pzeXC.js";import"./Layer-Dxbn270H.js";import"./resolveDefaultProps-DWr6cYN1.js";import"./get-CjriyByo.js";import"./Text-DypPSdGW.js";import"./ZIndexLayer-DbqtyGyr.js";import"./index-BVF0kXHx.js";import"./index-1nXePcyN.js";import"./chartDataContext-CqchZXTT.js";import"./axisSelectors-DCnWkJVk.js";import"./redux-toolkit.esm-Dgg6qtSz.js";import"./polarAxisSelectors-fwlxABjh.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BAKTnjax.js";import"./RechartsWrapper-s6Vs5Xpk.js";import"./index-ci5i4wie.js";import"./index-WxTRzxAc.js";import"./renderedTicksSlice-CNgYWrGR.js";import"./index-COioUcWp.js";import"./fillDefinitions-DSzXNzWY.js";import"./CartesianChart-DX5gv-no.js";import"./CategoricalChart-DYbGd5bt.js";import"./getRadiusAndStrokeWidthFromDot-DfVwrxvI.js";import"./Curve-BCv1reWL.js";import"./types-BeYmPwAQ.js";import"./step-DGQmTggn.js";import"./path-BBMZd4YL.js";import"./dataEntryStyles-Ys591qFx.js";import"./Label-BleBNECW.js";import"./ActivePoints-CsIXbrkR.js";import"./Dot-BiGnivZU.js";import"./activeStyles-CnXixr5S.js";import"./useAnimationId-C9nBTiBH.js";import"./Symbols-BEmpWtmF.js";import"./symbol-jiS3uqEh.js";import"./ErrorBarContext-DOK4A7u1.js";import"./SetGraphicalItem-B3UvekQK.js";import"./ActiveShapeUtils-DMxtnaFo.js";import"./useEffectiveDataKey-C0cx-fvf.js";import"./CartesianAxis-D5Q1qJ6n.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./CartesianScaleHelper-C9Oze4oB.js";import"./getUniqPayload-BTRW8uzr.js";import"./uniqBy-BaC169Ne.js";import"./iteratee-BXEZbglb.js";import"./isArguments-yB-y1yaH.js";import"./Cross-BDEgPzRI.js";import"./Rectangle-DK2SP0z9.js";import"./util-Dxo8gN5i.js";import"./Sector-W3gj33zU.js";const Fe={component:i},a={render:u=>{const[l,h]=g.useState(2),[y,k]=g.useState(5);return e.createElement(e.Fragment,null,e.createElement(B,{width:"100%",height:400},e.createElement(p,{data:c},e.createElement(t,{dataKey:"uv",isAnimationActive:!1}),e.createElement(i,{startIndex:l,endIndex:y,onChange:r=>{k(r.endIndex),h(r.startIndex)},alwaysShowText:!0}))),e.createElement("input",{type:"number","aria-label":"startIndex",value:l,onChange:r=>{const n=Number(r.target.value);Number.isInteger(n)&&h(n)}}),e.createElement("input",{"aria-label":"endIndex",value:y,onChange:r=>{const n=Number(r.target.value);Number.isInteger(n)&&k(n)}}))}},o={render:u=>e.createElement(p,{width:600,height:300,data:c,margin:{top:0,right:0,left:0,bottom:0}},e.createElement(S,{dataKey:"name"}),e.createElement(A,null),e.createElement(d,{strokeDasharray:"3 3"}),e.createElement(R,null),e.createElement(t,{type:"monotone",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8}}),e.createElement(t,{type:"monotone",dataKey:"uv",stroke:"#82ca9d"}),e.createElement(m,{stroke:"red",strokeOpacity:"red",strokeWidth:3,strokeLinecap:"round",y:1e3}),e.createElement(i,{dataKey:"name"},e.createElement(D,null,e.createElement(m,{key:"test",stroke:"red",strokeOpacity:"red",strokeWidth:3,strokeLinecap:"round",y:1e3}),e.createElement(d,{strokeDasharray:"1 1",verticalPoints:[10,20,30],horizontalPoints:[10,20,30]}),e.createElement(t,{type:"monotone",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8}}),e.createElement(t,{type:"monotone",dataKey:"uv",stroke:"#82ca9d"}))),e.createElement(w,null))},s={render:u=>e.createElement(p,{width:600,height:300,data:c},e.createElement(i,null,e.createElement(D,null,e.createElement(m,{key:"test",stroke:"red",strokeOpacity:"red",strokeWidth:3,strokeLinecap:"round",y:1e3}),e.createElement(d,{strokeDasharray:"1 1",verticalPoints:[10,20,30],horizontalPoints:[10,20,30]}),e.createElement(t,{type:"monotone",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8}}),e.createElement(t,{type:"monotone",dataKey:"uv",stroke:"#82ca9d"}))))},je=["ControlledBrush","PanoramicBrush","NoChartBrush"];var v,C,x;a.parameters={...a.parameters,docs:{...(v=a.parameters)==null?void 0:v.docs,source:{originalSource:`{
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

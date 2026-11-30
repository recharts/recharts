import{r as g,R as e}from"./iframe-DGpydBRS.js";import{B as i}from"./Brush-CmkySKLy.js";import{R as B}from"./zIndexSlice-CSfHXNZL.js";import{C as p}from"./ComposedChart-DcNWPqxJ.js";import{p as c}from"./Page-Cj8EiXz7.js";import{L as t}from"./Line-CPwqJdhK.js";import{L as D}from"./LineChart-DLdbhsdA.js";import{R as m}from"./ReferenceLine-Z9z2TygW.js";import{C as d}from"./CartesianGrid-D4zNkN7S.js";import{X as S}from"./XAxis-DSquEEJY.js";import{Y as A}from"./YAxis-CxhcPaD8.js";import{L as R}from"./Legend-Chqux4IG.js";import{T as w}from"./Tooltip-0rpHVpYh.js";import"./preload-helper-Dp1pzeXC.js";import"./Layer-Caipigic.js";import"./resolveDefaultProps-DiMyXUkr.js";import"./get-CjriyByo.js";import"./Text-CKNS-CXa.js";import"./ZIndexLayer-B9wln-bc.js";import"./index-CWRM2hM6.js";import"./index-CsLNsi4p.js";import"./chartDataContext-BRFzdDXM.js";import"./axisSelectors-CMM1iHSI.js";import"./redux-toolkit.esm-fCOynwQ0.js";import"./polarAxisSelectors-B8sjy7Dp.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Bpjc8bNk.js";import"./RechartsWrapper-CzvwkwrF.js";import"./index-C6jv6x9o.js";import"./index-Bt8X7UMl.js";import"./renderedTicksSlice-QrlVBCZA.js";import"./index-RmSVpRLj.js";import"./fillDefinitions-DMvLYfWA.js";import"./CartesianChart-CHsSdF_z.js";import"./CategoricalChart-CStB4SO8.js";import"./getRadiusAndStrokeWidthFromDot-BaEXwx1c.js";import"./Curve-9BUG1fYM.js";import"./types-YXtUh4DU.js";import"./step-C4r9joge.js";import"./path-BBMZd4YL.js";import"./dataEntryStyles-DwQoIkvM.js";import"./Label-Cny6kGcP.js";import"./ActivePoints-Di6izkpy.js";import"./Dot-DH8PnNOR.js";import"./activeStyles-CLv-QTNf.js";import"./useAnimationId-CfwzM10p.js";import"./Symbols-D6tgrxJM.js";import"./symbol-BkLbKY6F.js";import"./ErrorBarContext-BhhQD29j.js";import"./SetGraphicalItem-DX1y49cD.js";import"./ActiveShapeUtils-BYH3ugyg.js";import"./useEffectiveDataKey-xJjHDo4_.js";import"./CartesianAxis-wIJTfZXc.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./CartesianScaleHelper-C9Oze4oB.js";import"./getUniqPayload-Bpapr4NH.js";import"./uniqBy-D207ZKg5.js";import"./iteratee-qq-um3YR.js";import"./isArguments-yB-y1yaH.js";import"./Cross-Bzj1AeCL.js";import"./Rectangle-Cp8htT9g.js";import"./util-Dxo8gN5i.js";import"./Sector-BXjIfFRi.js";const Fe={component:i},a={render:u=>{const[l,h]=g.useState(2),[y,k]=g.useState(5);return e.createElement(e.Fragment,null,e.createElement(B,{width:"100%",height:400},e.createElement(p,{data:c},e.createElement(t,{dataKey:"uv",isAnimationActive:!1}),e.createElement(i,{startIndex:l,endIndex:y,onChange:r=>{k(r.endIndex),h(r.startIndex)},alwaysShowText:!0}))),e.createElement("input",{type:"number","aria-label":"startIndex",value:l,onChange:r=>{const n=Number(r.target.value);Number.isInteger(n)&&h(n)}}),e.createElement("input",{"aria-label":"endIndex",value:y,onChange:r=>{const n=Number(r.target.value);Number.isInteger(n)&&k(n)}}))}},o={render:u=>e.createElement(p,{width:600,height:300,data:c,margin:{top:0,right:0,left:0,bottom:0}},e.createElement(S,{dataKey:"name"}),e.createElement(A,null),e.createElement(d,{strokeDasharray:"3 3"}),e.createElement(R,null),e.createElement(t,{type:"monotone",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8}}),e.createElement(t,{type:"monotone",dataKey:"uv",stroke:"#82ca9d"}),e.createElement(m,{stroke:"red",strokeOpacity:"red",strokeWidth:3,strokeLinecap:"round",y:1e3}),e.createElement(i,{dataKey:"name"},e.createElement(D,null,e.createElement(m,{key:"test",stroke:"red",strokeOpacity:"red",strokeWidth:3,strokeLinecap:"round",y:1e3}),e.createElement(d,{strokeDasharray:"1 1",verticalPoints:[10,20,30],horizontalPoints:[10,20,30]}),e.createElement(t,{type:"monotone",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8}}),e.createElement(t,{type:"monotone",dataKey:"uv",stroke:"#82ca9d"}))),e.createElement(w,null))},s={render:u=>e.createElement(p,{width:600,height:300,data:c},e.createElement(i,null,e.createElement(D,null,e.createElement(m,{key:"test",stroke:"red",strokeOpacity:"red",strokeWidth:3,strokeLinecap:"round",y:1e3}),e.createElement(d,{strokeDasharray:"1 1",verticalPoints:[10,20,30],horizontalPoints:[10,20,30]}),e.createElement(t,{type:"monotone",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8}}),e.createElement(t,{type:"monotone",dataKey:"uv",stroke:"#82ca9d"}))))},je=["ControlledBrush","PanoramicBrush","NoChartBrush"];var v,C,x;a.parameters={...a.parameters,docs:{...(v=a.parameters)==null?void 0:v.docs,source:{originalSource:`{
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

import{r as g,R as e}from"./iframe-Cw3eybZn.js";import{B as s}from"./Brush-CFhY0R8d.js";import{R as B}from"./zIndexSlice-BqufBBMC.js";import{C as p}from"./ComposedChart-JxBMNoGw.js";import{p as c}from"./Page-Cj8EiXz7.js";import{L as t}from"./Line-DLll9n0X.js";import{L as D}from"./LineChart-BDe7bDUg.js";import{R as m}from"./ReferenceLine-DDgiq1p1.js";import{C as d}from"./CartesianGrid-oKSaCM0U.js";import{X as S}from"./XAxis-BM9mfYuA.js";import{Y as A}from"./YAxis-Bj91qzSQ.js";import{L as R}from"./Legend-CJaJ1J51.js";import{T as w}from"./Tooltip-Dty_7-1H.js";import"./preload-helper-Dp1pzeXC.js";import"./Layer-Dw04Jrgs.js";import"./resolveDefaultProps-eD9d_170.js";import"./get-DkFe6FfX.js";import"./Text-FYLtAcn7.js";import"./ZIndexLayer-DfdbYqAs.js";import"./index-CcCCrg1D.js";import"./index-CaPxOSck.js";import"./chartDataContext-CO4wxn87.js";import"./RechartsWrapper-k9Ug3D7N.js";import"./axisSelectors-CvTRqI8b.js";import"./redux-toolkit.esm-x5Uhypwh.js";import"./viewport-C883Fu3Q.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-BDSK_wQe.js";import"./index-Dq9WxAOQ.js";import"./renderedTicksSlice-BD5zssVB.js";import"./index-CWK_WZLH.js";import"./fillDefinitions-DPc3l0F2.js";import"./zoomAnimationRegistry-PlOo1snV.js";import"./getTicks-CTflX2oY.js";import"./CategoricalChart-CNIdgEch.js";import"./CartesianChart-Dsxb_vDz.js";import"./once-Cymp7K-m.js";import"./Curve-BIIQxB4Y.js";import"./types-9uaMAelZ.js";import"./step-DzjUA3xx.js";import"./path-BBMZd4YL.js";import"./useAnimationId-DVwRepP6.js";import"./dataEntryStyles-Bv2j5Q8v.js";import"./Label-Gi8qd8Vk.js";import"./ActivePoints-DXb2Z3pw.js";import"./Dot-ChwgvZNQ.js";import"./Symbols-B0oPPxr9.js";import"./symbol-CLJ2Wd0A.js";import"./activeStyles-CoWeZqrH.js";import"./ErrorBarContext-Bj9eFZXy.js";import"./SetGraphicalItem-B1zXnIAx.js";import"./useIsDotOffScreen-DfkYo9Kz.js";import"./ActiveShapeUtils-B38x4-An.js";import"./useEffectiveDataKey-CbwlG9FR.js";import"./CartesianScaleHelper-C9Oze4oB.js";import"./CartesianAxis-CrMEmYHy.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-BEVP1Yic.js";import"./Rectangle-D-9czPkM.js";import"./util-Dxo8gN5i.js";import"./Sector-nHmPVtV1.js";const je={component:s},a={render:u=>{const[l,h]=g.useState(2),[y,k]=g.useState(5);return e.createElement(e.Fragment,null,e.createElement(B,{width:"100%",height:400},e.createElement(p,{data:c},e.createElement(t,{dataKey:"uv",isAnimationActive:!1}),e.createElement(s,{startIndex:l,endIndex:y,onChange:r=>{k(r.endIndex),h(r.startIndex)},alwaysShowText:!0}))),e.createElement("input",{type:"number","aria-label":"startIndex",value:l,onChange:r=>{const n=Number(r.target.value);Number.isInteger(n)&&h(n)}}),e.createElement("input",{"aria-label":"endIndex",value:y,onChange:r=>{const n=Number(r.target.value);Number.isInteger(n)&&k(n)}}))}},o={render:u=>e.createElement(p,{width:600,height:300,data:c,margin:{top:0,right:0,left:0,bottom:0}},e.createElement(S,{dataKey:"name"}),e.createElement(A,null),e.createElement(d,{strokeDasharray:"3 3"}),e.createElement(R,null),e.createElement(t,{type:"monotone",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8}}),e.createElement(t,{type:"monotone",dataKey:"uv",stroke:"#82ca9d"}),e.createElement(m,{stroke:"red",strokeOpacity:"red",strokeWidth:3,strokeLinecap:"round",y:1e3}),e.createElement(s,{dataKey:"name"},e.createElement(D,null,e.createElement(m,{key:"test",stroke:"red",strokeOpacity:"red",strokeWidth:3,strokeLinecap:"round",y:1e3}),e.createElement(d,{strokeDasharray:"1 1",verticalPoints:[10,20,30],horizontalPoints:[10,20,30]}),e.createElement(t,{type:"monotone",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8}}),e.createElement(t,{type:"monotone",dataKey:"uv",stroke:"#82ca9d"}))),e.createElement(w,null))},i={render:u=>e.createElement(p,{width:600,height:300,data:c},e.createElement(s,null,e.createElement(D,null,e.createElement(m,{key:"test",stroke:"red",strokeOpacity:"red",strokeWidth:3,strokeLinecap:"round",y:1e3}),e.createElement(d,{strokeDasharray:"1 1",verticalPoints:[10,20,30],horizontalPoints:[10,20,30]}),e.createElement(t,{type:"monotone",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8}}),e.createElement(t,{type:"monotone",dataKey:"uv",stroke:"#82ca9d"}))))},qe=["ControlledBrush","PanoramicBrush","NoChartBrush"];var v,C,x;a.parameters={...a.parameters,docs:{...(v=a.parameters)==null?void 0:v.docs,source:{originalSource:`{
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

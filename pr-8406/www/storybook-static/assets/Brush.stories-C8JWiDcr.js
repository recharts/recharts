import{r as g,R as e}from"./iframe-Ci7fIxTq.js";import{B as s}from"./Brush-ygXKBbxe.js";import{R as B}from"./zIndexSlice-CYNvekQq.js";import{C as p}from"./ComposedChart-DgYLHG9s.js";import{p as c}from"./Page-Cj8EiXz7.js";import{L as t}from"./Line-CUG0Zcgq.js";import{L as D}from"./LineChart-CoKAzruT.js";import{R as m}from"./ReferenceLine-BfXeL2ub.js";import{C as d}from"./CartesianGrid-Bi3kp4rX.js";import{X as S}from"./XAxis-DJt_Ekm-.js";import{Y as A}from"./YAxis-WBxINV4G.js";import{L as R}from"./Legend-DSw1I5by.js";import{T as w}from"./Tooltip-CPy2UAWO.js";import"./preload-helper-Dp1pzeXC.js";import"./Layer-bJvDZT-a.js";import"./resolveDefaultProps-Dtnaj5Ih.js";import"./get-cmkoey9f.js";import"./Text-C2OEIonf.js";import"./ZIndexLayer-DzQeQLJT.js";import"./index-Do0BB5dj.js";import"./index-CLPTl5Fh.js";import"./chartDataContext-0GYN-Vld.js";import"./axisSelectors-DJW2bLVP.js";import"./redux-toolkit.esm-CBe3F4L0.js";import"./polarAxisSelectors-B_K-RsL-.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DoU6mfz_.js";import"./RechartsWrapper-C_8syDAU.js";import"./index-DRSwwpe0.js";import"./index-BW12FFlL.js";import"./renderedTicksSlice-B59zXgNl.js";import"./index-BecRH1aD.js";import"./fillDefinitions-D_wQjOqF.js";import"./CartesianChart-tzYybs0q.js";import"./CategoricalChart-D-LeNM4t.js";import"./getRadiusAndStrokeWidthFromDot-C476XuPi.js";import"./Curve-C7wIREAW.js";import"./types-CA6XBQnJ.js";import"./step-bcryI1f-.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-DP6gRdA9.js";import"./dataEntryStyles-D9YwH6sM.js";import"./Label-hftUR_om.js";import"./ActivePoints-QvLvbE2L.js";import"./Dot-yQefiGhu.js";import"./activeStyles-Bt3nODt3.js";import"./useAnimationId-6uIGqk-u.js";import"./Symbols-83CmWoMh.js";import"./symbol-C-AS8PIG.js";import"./ErrorBarContext-CTad6QQl.js";import"./SetGraphicalItem-BrDFDDMX.js";import"./ActiveShapeUtils-D6jtIfaa.js";import"./useEffectiveDataKey-Cz-ai00Z.js";import"./CartesianAxis-De5ZquE4.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./CartesianScaleHelper-C9Oze4oB.js";import"./getUniqPayload-CaGpyYu8.js";import"./uniqBy-CQb218Mc.js";import"./iteratee-CNReGfXF.js";import"./isArguments-D_mRQkS-.js";import"./Cross-BAvLZ_tn.js";import"./Rectangle-hNnwJuNf.js";import"./util-Dxo8gN5i.js";import"./Sector-DUuaA45X.js";const je={component:s},a={render:u=>{const[l,h]=g.useState(2),[y,k]=g.useState(5);return e.createElement(e.Fragment,null,e.createElement(B,{width:"100%",height:400},e.createElement(p,{data:c},e.createElement(t,{dataKey:"uv",isAnimationActive:!1}),e.createElement(s,{startIndex:l,endIndex:y,onChange:r=>{k(r.endIndex),h(r.startIndex)},alwaysShowText:!0}))),e.createElement("input",{type:"number","aria-label":"startIndex",value:l,onChange:r=>{const n=Number(r.target.value);Number.isInteger(n)&&h(n)}}),e.createElement("input",{"aria-label":"endIndex",value:y,onChange:r=>{const n=Number(r.target.value);Number.isInteger(n)&&k(n)}}))}},o={render:u=>e.createElement(p,{width:600,height:300,data:c,margin:{top:0,right:0,left:0,bottom:0}},e.createElement(S,{dataKey:"name"}),e.createElement(A,null),e.createElement(d,{strokeDasharray:"3 3"}),e.createElement(R,null),e.createElement(t,{type:"monotone",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8}}),e.createElement(t,{type:"monotone",dataKey:"uv",stroke:"#82ca9d"}),e.createElement(m,{stroke:"red",strokeOpacity:"red",strokeWidth:3,strokeLinecap:"round",y:1e3}),e.createElement(s,{dataKey:"name"},e.createElement(D,null,e.createElement(m,{key:"test",stroke:"red",strokeOpacity:"red",strokeWidth:3,strokeLinecap:"round",y:1e3}),e.createElement(d,{strokeDasharray:"1 1",verticalPoints:[10,20,30],horizontalPoints:[10,20,30]}),e.createElement(t,{type:"monotone",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8}}),e.createElement(t,{type:"monotone",dataKey:"uv",stroke:"#82ca9d"}))),e.createElement(w,null))},i={render:u=>e.createElement(p,{width:600,height:300,data:c},e.createElement(s,null,e.createElement(D,null,e.createElement(m,{key:"test",stroke:"red",strokeOpacity:"red",strokeWidth:3,strokeLinecap:"round",y:1e3}),e.createElement(d,{strokeDasharray:"1 1",verticalPoints:[10,20,30],horizontalPoints:[10,20,30]}),e.createElement(t,{type:"monotone",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8}}),e.createElement(t,{type:"monotone",dataKey:"uv",stroke:"#82ca9d"}))))},qe=["ControlledBrush","PanoramicBrush","NoChartBrush"];var v,C,x;a.parameters={...a.parameters,docs:{...(v=a.parameters)==null?void 0:v.docs,source:{originalSource:`{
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

import{r as g,R as e}from"./iframe-r--bDPJ2.js";import{B as s}from"./Brush-BNphWwRZ.js";import{R as B}from"./zIndexSlice-B3ObGt2H.js";import{C as p}from"./ComposedChart-Cw81qeWK.js";import{p as c}from"./Page-Cj8EiXz7.js";import{L as t}from"./Line-CuwZ_2fE.js";import{L as D}from"./LineChart-Coixkwzv.js";import{R as m}from"./ReferenceLine-NZeHsIX_.js";import{C as d}from"./CartesianGrid-BR1ELLIW.js";import{X as S}from"./XAxis-BfJIFYQR.js";import{Y as A}from"./YAxis-CpB0Hw3T.js";import{L as R}from"./Legend-Dz6WYuQM.js";import{T as w}from"./Tooltip-NQ5BvjrV.js";import"./preload-helper-Dp1pzeXC.js";import"./Layer-DfuWr1iD.js";import"./resolveDefaultProps-BxcP_ky4.js";import"./get-cmkoey9f.js";import"./Text-B2uogxMW.js";import"./ZIndexLayer-BwPsiDqz.js";import"./index-Bp5Qp2ML.js";import"./index-DtsV3PRW.js";import"./chartDataContext-b821UKde.js";import"./axisSelectors-YQqJNKaN.js";import"./redux-toolkit.esm-CGCMMJxh.js";import"./polarAxisSelectors-CMlwLlPo.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Piu_jCyK.js";import"./RechartsWrapper-CRJ2A0Sp.js";import"./index-BWu0RBmb.js";import"./index-Bu5Lw8A9.js";import"./renderedTicksSlice-DIWC58ia.js";import"./index-BZulcp9X.js";import"./fillDefinitions-5yyCAOjU.js";import"./CartesianChart-BBVeq3T6.js";import"./CategoricalChart-DhuCZcJ7.js";import"./getRadiusAndStrokeWidthFromDot-B8siwge8.js";import"./Curve-D4Rf30fJ.js";import"./types-IWjbOrOV.js";import"./step-DtpMbXeB.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-DZl4BTPF.js";import"./dataEntryStyles-3ko2a2x7.js";import"./Label-Ar-4jN84.js";import"./ActivePoints-O32Qcm1_.js";import"./Dot-C9p2lR3z.js";import"./activeStyles-sXci804n.js";import"./useAnimationId-DjxDXZV3.js";import"./Symbols-DCUMNzSW.js";import"./symbol-BCNj-S4D.js";import"./ErrorBarContext-C7aYmSOV.js";import"./SetGraphicalItem-C-dzTAS1.js";import"./ActiveShapeUtils-CmzttNgz.js";import"./useEffectiveDataKey-BuGj1WyN.js";import"./CartesianAxis-Whd8aKHC.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./CartesianScaleHelper-C9Oze4oB.js";import"./getUniqPayload-D5D8U6Nh.js";import"./uniqBy-BlX3gXP0.js";import"./iteratee-nmyMk7al.js";import"./isArguments-D_mRQkS-.js";import"./Cross-DQ_f5_S3.js";import"./Rectangle-DKK3Vp5A.js";import"./util-Dxo8gN5i.js";import"./Sector-DBxPtnkz.js";const je={component:s},a={render:u=>{const[l,h]=g.useState(2),[y,k]=g.useState(5);return e.createElement(e.Fragment,null,e.createElement(B,{width:"100%",height:400},e.createElement(p,{data:c},e.createElement(t,{dataKey:"uv",isAnimationActive:!1}),e.createElement(s,{startIndex:l,endIndex:y,onChange:r=>{k(r.endIndex),h(r.startIndex)},alwaysShowText:!0}))),e.createElement("input",{type:"number","aria-label":"startIndex",value:l,onChange:r=>{const n=Number(r.target.value);Number.isInteger(n)&&h(n)}}),e.createElement("input",{"aria-label":"endIndex",value:y,onChange:r=>{const n=Number(r.target.value);Number.isInteger(n)&&k(n)}}))}},o={render:u=>e.createElement(p,{width:600,height:300,data:c,margin:{top:0,right:0,left:0,bottom:0}},e.createElement(S,{dataKey:"name"}),e.createElement(A,null),e.createElement(d,{strokeDasharray:"3 3"}),e.createElement(R,null),e.createElement(t,{type:"monotone",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8}}),e.createElement(t,{type:"monotone",dataKey:"uv",stroke:"#82ca9d"}),e.createElement(m,{stroke:"red",strokeOpacity:"red",strokeWidth:3,strokeLinecap:"round",y:1e3}),e.createElement(s,{dataKey:"name"},e.createElement(D,null,e.createElement(m,{key:"test",stroke:"red",strokeOpacity:"red",strokeWidth:3,strokeLinecap:"round",y:1e3}),e.createElement(d,{strokeDasharray:"1 1",verticalPoints:[10,20,30],horizontalPoints:[10,20,30]}),e.createElement(t,{type:"monotone",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8}}),e.createElement(t,{type:"monotone",dataKey:"uv",stroke:"#82ca9d"}))),e.createElement(w,null))},i={render:u=>e.createElement(p,{width:600,height:300,data:c},e.createElement(s,null,e.createElement(D,null,e.createElement(m,{key:"test",stroke:"red",strokeOpacity:"red",strokeWidth:3,strokeLinecap:"round",y:1e3}),e.createElement(d,{strokeDasharray:"1 1",verticalPoints:[10,20,30],horizontalPoints:[10,20,30]}),e.createElement(t,{type:"monotone",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8}}),e.createElement(t,{type:"monotone",dataKey:"uv",stroke:"#82ca9d"}))))},qe=["ControlledBrush","PanoramicBrush","NoChartBrush"];var v,C,x;a.parameters={...a.parameters,docs:{...(v=a.parameters)==null?void 0:v.docs,source:{originalSource:`{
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

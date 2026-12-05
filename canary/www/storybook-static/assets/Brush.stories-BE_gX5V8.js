import{r as g,R as e}from"./iframe-nMiacrs8.js";import{B as s}from"./Brush-DRAg0_A1.js";import{R as B}from"./zIndexSlice-DmNif1nc.js";import{C as p}from"./ComposedChart-BUEH60D2.js";import{p as c}from"./Page-Cj8EiXz7.js";import{L as t}from"./Line-DeDKeMno.js";import{L as D}from"./LineChart-qdeME9_B.js";import{R as m}from"./ReferenceLine-5-2WOXiA.js";import{C as d}from"./CartesianGrid-Dzx7q-bh.js";import{X as S}from"./XAxis-CwvxB25c.js";import{Y as A}from"./YAxis-Dx_ICVhZ.js";import{L as R}from"./Legend-B8-yqRAa.js";import{T as w}from"./Tooltip-BVvYtKxf.js";import"./preload-helper-Dp1pzeXC.js";import"./Layer-COUlLs1Q.js";import"./resolveDefaultProps-DNqNggf1.js";import"./get-cmkoey9f.js";import"./Text-qNj986oQ.js";import"./ZIndexLayer-Cb9mrKBm.js";import"./index-KWFbczgo.js";import"./index-BbFbRb-9.js";import"./chartDataContext-BN-foa7Q.js";import"./axisSelectors-DF6nGvTu.js";import"./redux-toolkit.esm-D_visZsY.js";import"./polarAxisSelectors-BCN89SJz.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-D5zv6BWw.js";import"./RechartsWrapper-DBxIDg8D.js";import"./index-CNiDvWDF.js";import"./index-rlJj8uS8.js";import"./renderedTicksSlice-7dIkrhnY.js";import"./index-Bt8EkSCk.js";import"./fillDefinitions-ClGQXH1I.js";import"./CartesianChart-DKDCiAj8.js";import"./CategoricalChart-By-hhAZN.js";import"./getRadiusAndStrokeWidthFromDot-BJMfbDHa.js";import"./Curve-MeQKKqa9.js";import"./types-ByY2ZBHu.js";import"./step-Lhe8R-Uy.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-BUdmiq1U.js";import"./dataEntryStyles-5N1G6fKS.js";import"./Label-CysQ4fLE.js";import"./ActivePoints-CggwPFk5.js";import"./Dot-CGlp1HwF.js";import"./activeStyles-DE-oLPhi.js";import"./useAnimationId-D4fEngn0.js";import"./Symbols-CCT8z2H9.js";import"./symbol-CCArJhZR.js";import"./ErrorBarContext-DEZTjdse.js";import"./SetGraphicalItem-Da3mBp-n.js";import"./ActiveShapeUtils-iIiAWcXW.js";import"./useEffectiveDataKey-B_IjXCEy.js";import"./CartesianAxis-CJN_j_W5.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./CartesianScaleHelper-C9Oze4oB.js";import"./getUniqPayload-Dntldwse.js";import"./uniqBy-CIydOx1o.js";import"./iteratee-rDX0sJ-7.js";import"./isArguments-D_mRQkS-.js";import"./Cross-D3rNJOdT.js";import"./Rectangle-DNICVJya.js";import"./util-Dxo8gN5i.js";import"./Sector-YpARyfVE.js";const je={component:s},a={render:u=>{const[l,h]=g.useState(2),[y,k]=g.useState(5);return e.createElement(e.Fragment,null,e.createElement(B,{width:"100%",height:400},e.createElement(p,{data:c},e.createElement(t,{dataKey:"uv",isAnimationActive:!1}),e.createElement(s,{startIndex:l,endIndex:y,onChange:r=>{k(r.endIndex),h(r.startIndex)},alwaysShowText:!0}))),e.createElement("input",{type:"number","aria-label":"startIndex",value:l,onChange:r=>{const n=Number(r.target.value);Number.isInteger(n)&&h(n)}}),e.createElement("input",{"aria-label":"endIndex",value:y,onChange:r=>{const n=Number(r.target.value);Number.isInteger(n)&&k(n)}}))}},o={render:u=>e.createElement(p,{width:600,height:300,data:c,margin:{top:0,right:0,left:0,bottom:0}},e.createElement(S,{dataKey:"name"}),e.createElement(A,null),e.createElement(d,{strokeDasharray:"3 3"}),e.createElement(R,null),e.createElement(t,{type:"monotone",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8}}),e.createElement(t,{type:"monotone",dataKey:"uv",stroke:"#82ca9d"}),e.createElement(m,{stroke:"red",strokeOpacity:"red",strokeWidth:3,strokeLinecap:"round",y:1e3}),e.createElement(s,{dataKey:"name"},e.createElement(D,null,e.createElement(m,{key:"test",stroke:"red",strokeOpacity:"red",strokeWidth:3,strokeLinecap:"round",y:1e3}),e.createElement(d,{strokeDasharray:"1 1",verticalPoints:[10,20,30],horizontalPoints:[10,20,30]}),e.createElement(t,{type:"monotone",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8}}),e.createElement(t,{type:"monotone",dataKey:"uv",stroke:"#82ca9d"}))),e.createElement(w,null))},i={render:u=>e.createElement(p,{width:600,height:300,data:c},e.createElement(s,null,e.createElement(D,null,e.createElement(m,{key:"test",stroke:"red",strokeOpacity:"red",strokeWidth:3,strokeLinecap:"round",y:1e3}),e.createElement(d,{strokeDasharray:"1 1",verticalPoints:[10,20,30],horizontalPoints:[10,20,30]}),e.createElement(t,{type:"monotone",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8}}),e.createElement(t,{type:"monotone",dataKey:"uv",stroke:"#82ca9d"}))))},qe=["ControlledBrush","PanoramicBrush","NoChartBrush"];var v,C,x;a.parameters={...a.parameters,docs:{...(v=a.parameters)==null?void 0:v.docs,source:{originalSource:`{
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

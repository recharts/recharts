import{r as g,R as e}from"./iframe-auXR4YzP.js";import{B as s}from"./Brush-BGkT34E9.js";import{R as B}from"./zIndexSlice-CHAetBia.js";import{C as p}from"./ComposedChart-CGPKOiBV.js";import{p as c}from"./Page-Cj8EiXz7.js";import{L as t}from"./Line-tGD0g3DE.js";import{L as D}from"./LineChart-B73W07a1.js";import{R as m}from"./ReferenceLine-DsSk9wPY.js";import{C as d}from"./CartesianGrid-ByOSuMqD.js";import{X as S}from"./XAxis-C0HqGmYN.js";import{Y as A}from"./YAxis-2ZRuqLrn.js";import{L as R}from"./Legend-BtFjTq2B.js";import{T as w}from"./Tooltip-V1-jmz4u.js";import"./preload-helper-Dp1pzeXC.js";import"./Layer-D7bWOPhD.js";import"./resolveDefaultProps-6COrQjaM.js";import"./get-DkFe6FfX.js";import"./Text-D8RkAfdg.js";import"./ZIndexLayer-OUQx5bkT.js";import"./index-VPSClfb1.js";import"./index-CFmQqpNa.js";import"./chartDataContext-DylaOL_l.js";import"./RechartsWrapper-D39kkzLW.js";import"./axisSelectors-CcYUX65p.js";import"./redux-toolkit.esm-v3gkT-v4.js";import"./viewport-M-h5nENo.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-W6F4OKnk.js";import"./index-CeEPVDC9.js";import"./renderedTicksSlice-BmRLP5w0.js";import"./index-CK0Ht6o1.js";import"./fillDefinitions-DAMZGpSb.js";import"./zoomAnimationRegistry-I5vOce1y.js";import"./getTicks-92KtG4Hg.js";import"./CategoricalChart-C2-e91Ap.js";import"./CartesianChart-CdF_ywGg.js";import"./once-Cymp7K-m.js";import"./Curve-D4mRL6zg.js";import"./types-QICOF_m5.js";import"./step-BQWbkbYf.js";import"./path-BBMZd4YL.js";import"./useAnimationId-BNGtkx4Y.js";import"./dataEntryStyles-qHQFC4qn.js";import"./Label-NAkkogpG.js";import"./ActivePoints-L9CL9P41.js";import"./Dot-DKScA_NM.js";import"./Symbols-BHgDqPeY.js";import"./symbol-Cm3VUJbW.js";import"./activeStyles-DXHG9YjK.js";import"./ErrorBarContext-DRl_SsMP.js";import"./SetGraphicalItem-DTBpBcEU.js";import"./useIsDotOffScreen-Bw_9X6N7.js";import"./ActiveShapeUtils-ZRfVLTjB.js";import"./useEffectiveDataKey-BRLSm5u_.js";import"./CartesianScaleHelper-C9Oze4oB.js";import"./CartesianAxis-CWwETadd.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-VcmGoMQ1.js";import"./Rectangle-D19od265.js";import"./util-Dxo8gN5i.js";import"./Sector-B4GJUl8g.js";const je={component:s},a={render:u=>{const[l,h]=g.useState(2),[y,k]=g.useState(5);return e.createElement(e.Fragment,null,e.createElement(B,{width:"100%",height:400},e.createElement(p,{data:c},e.createElement(t,{dataKey:"uv",isAnimationActive:!1}),e.createElement(s,{startIndex:l,endIndex:y,onChange:r=>{k(r.endIndex),h(r.startIndex)},alwaysShowText:!0}))),e.createElement("input",{type:"number","aria-label":"startIndex",value:l,onChange:r=>{const n=Number(r.target.value);Number.isInteger(n)&&h(n)}}),e.createElement("input",{"aria-label":"endIndex",value:y,onChange:r=>{const n=Number(r.target.value);Number.isInteger(n)&&k(n)}}))}},o={render:u=>e.createElement(p,{width:600,height:300,data:c,margin:{top:0,right:0,left:0,bottom:0}},e.createElement(S,{dataKey:"name"}),e.createElement(A,null),e.createElement(d,{strokeDasharray:"3 3"}),e.createElement(R,null),e.createElement(t,{type:"monotone",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8}}),e.createElement(t,{type:"monotone",dataKey:"uv",stroke:"#82ca9d"}),e.createElement(m,{stroke:"red",strokeOpacity:"red",strokeWidth:3,strokeLinecap:"round",y:1e3}),e.createElement(s,{dataKey:"name"},e.createElement(D,null,e.createElement(m,{key:"test",stroke:"red",strokeOpacity:"red",strokeWidth:3,strokeLinecap:"round",y:1e3}),e.createElement(d,{strokeDasharray:"1 1",verticalPoints:[10,20,30],horizontalPoints:[10,20,30]}),e.createElement(t,{type:"monotone",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8}}),e.createElement(t,{type:"monotone",dataKey:"uv",stroke:"#82ca9d"}))),e.createElement(w,null))},i={render:u=>e.createElement(p,{width:600,height:300,data:c},e.createElement(s,null,e.createElement(D,null,e.createElement(m,{key:"test",stroke:"red",strokeOpacity:"red",strokeWidth:3,strokeLinecap:"round",y:1e3}),e.createElement(d,{strokeDasharray:"1 1",verticalPoints:[10,20,30],horizontalPoints:[10,20,30]}),e.createElement(t,{type:"monotone",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8}}),e.createElement(t,{type:"monotone",dataKey:"uv",stroke:"#82ca9d"}))))},qe=["ControlledBrush","PanoramicBrush","NoChartBrush"];var v,C,x;a.parameters={...a.parameters,docs:{...(v=a.parameters)==null?void 0:v.docs,source:{originalSource:`{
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

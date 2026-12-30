import{r as g,R as e}from"./iframe-BN7wD5hs.js";import{B as s}from"./Brush-DFa4Knmd.js";import{R as B}from"./zIndexSlice-D4dA3IXZ.js";import{C as p}from"./ComposedChart-BXo_mHlW.js";import{p as c}from"./Page-Cj8EiXz7.js";import{L as t}from"./Line-CR6-GUQ8.js";import{L as D}from"./LineChart-BibL-Kp0.js";import{R as m}from"./ReferenceLine-CM2XbRCF.js";import{C as d}from"./CartesianGrid-CV-lReSG.js";import{X as S}from"./XAxis-BS3UX64C.js";import{Y as A}from"./YAxis-BeMuw8Od.js";import{L as R}from"./Legend-Dzp2MV0G.js";import{T as w}from"./Tooltip-BcJ0gRx7.js";import"./preload-helper-Dp1pzeXC.js";import"./Layer-DtgHBlqx.js";import"./resolveDefaultProps-Dt6X-qd0.js";import"./get-DkFe6FfX.js";import"./Text-D9rCtmBd.js";import"./ZIndexLayer-DOh4SXN8.js";import"./index-CmkkOedA.js";import"./index-CjxCcM-W.js";import"./chartDataContext-1SZEkFBQ.js";import"./RechartsWrapper-C1g9ocGv.js";import"./axisSelectors-BeeOIKqV.js";import"./redux-toolkit.esm-DFVCzRxb.js";import"./viewport-C8EEdr0i.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-C8Lq5t3i.js";import"./index-DNBQX9N7.js";import"./renderedTicksSlice-BlTliyMa.js";import"./index-Uc7XPhJa.js";import"./fillDefinitions-Tku9J-tY.js";import"./zoomAnimationRegistry-2H-nTYD-.js";import"./getTicks-Dmtt47Fw.js";import"./CategoricalChart-DdepnSNy.js";import"./CartesianChart-BvJ8LFnC.js";import"./once-Cymp7K-m.js";import"./Curve-BzQYd4kL.js";import"./types-sauSDw9q.js";import"./step-aAZZi_k3.js";import"./path-BBMZd4YL.js";import"./useAnimationId-BmQCDZJP.js";import"./dataEntryStyles-BKwjkqCe.js";import"./Label-DrudBilM.js";import"./ActivePoints-DuyxFyrk.js";import"./Dot-CVArCTtn.js";import"./Symbols-CpHDgMLx.js";import"./symbol-DY-D89TU.js";import"./activeStyles-FSHZC1UF.js";import"./ErrorBarContext-BjElu6Ur.js";import"./SetGraphicalItem-BH2-ZyWu.js";import"./useIsDotOffScreen-BKpU7DWz.js";import"./ActiveShapeUtils-gxBRvWjD.js";import"./useEffectiveDataKey-C_8svSzN.js";import"./CartesianScaleHelper-C9Oze4oB.js";import"./CartesianAxis-BHZkA_7C.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-S-aHQT1f.js";import"./Rectangle-BBxsxqTn.js";import"./util-Dxo8gN5i.js";import"./Sector-B-n8c94Q.js";const je={component:s},a={render:u=>{const[l,h]=g.useState(2),[y,k]=g.useState(5);return e.createElement(e.Fragment,null,e.createElement(B,{width:"100%",height:400},e.createElement(p,{data:c},e.createElement(t,{dataKey:"uv",isAnimationActive:!1}),e.createElement(s,{startIndex:l,endIndex:y,onChange:r=>{k(r.endIndex),h(r.startIndex)},alwaysShowText:!0}))),e.createElement("input",{type:"number","aria-label":"startIndex",value:l,onChange:r=>{const n=Number(r.target.value);Number.isInteger(n)&&h(n)}}),e.createElement("input",{"aria-label":"endIndex",value:y,onChange:r=>{const n=Number(r.target.value);Number.isInteger(n)&&k(n)}}))}},o={render:u=>e.createElement(p,{width:600,height:300,data:c,margin:{top:0,right:0,left:0,bottom:0}},e.createElement(S,{dataKey:"name"}),e.createElement(A,null),e.createElement(d,{strokeDasharray:"3 3"}),e.createElement(R,null),e.createElement(t,{type:"monotone",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8}}),e.createElement(t,{type:"monotone",dataKey:"uv",stroke:"#82ca9d"}),e.createElement(m,{stroke:"red",strokeOpacity:"red",strokeWidth:3,strokeLinecap:"round",y:1e3}),e.createElement(s,{dataKey:"name"},e.createElement(D,null,e.createElement(m,{key:"test",stroke:"red",strokeOpacity:"red",strokeWidth:3,strokeLinecap:"round",y:1e3}),e.createElement(d,{strokeDasharray:"1 1",verticalPoints:[10,20,30],horizontalPoints:[10,20,30]}),e.createElement(t,{type:"monotone",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8}}),e.createElement(t,{type:"monotone",dataKey:"uv",stroke:"#82ca9d"}))),e.createElement(w,null))},i={render:u=>e.createElement(p,{width:600,height:300,data:c},e.createElement(s,null,e.createElement(D,null,e.createElement(m,{key:"test",stroke:"red",strokeOpacity:"red",strokeWidth:3,strokeLinecap:"round",y:1e3}),e.createElement(d,{strokeDasharray:"1 1",verticalPoints:[10,20,30],horizontalPoints:[10,20,30]}),e.createElement(t,{type:"monotone",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8}}),e.createElement(t,{type:"monotone",dataKey:"uv",stroke:"#82ca9d"}))))},qe=["ControlledBrush","PanoramicBrush","NoChartBrush"];var v,C,x;a.parameters={...a.parameters,docs:{...(v=a.parameters)==null?void 0:v.docs,source:{originalSource:`{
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

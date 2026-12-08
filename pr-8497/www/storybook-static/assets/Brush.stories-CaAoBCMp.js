import{r as g,R as e}from"./iframe-CKMJOeJV.js";import{B as i}from"./Brush-BRUDqLud.js";import{R as B}from"./zIndexSlice-BowowWZQ.js";import{C as p}from"./ComposedChart-C7dUHYeV.js";import{p as c}from"./Page-Cj8EiXz7.js";import{L as t}from"./Line-CdBtn52O.js";import{L as D}from"./LineChart-Dp5O6dbk.js";import{R as m}from"./ReferenceLine-Djc2K3EE.js";import{C as d}from"./CartesianGrid-BxNwiexL.js";import{X as S}from"./XAxis-DNNvyAeu.js";import{Y as A}from"./YAxis-CRj7Y09B.js";import{L as R}from"./Legend-Bk7BNx6N.js";import{T as w}from"./Tooltip-DUdigXbo.js";import"./preload-helper-Dp1pzeXC.js";import"./Layer-4zao4VCJ.js";import"./resolveDefaultProps-Cu5dNeQg.js";import"./get-cmkoey9f.js";import"./Text-DqFQfrj8.js";import"./ZIndexLayer-BM_MvMEU.js";import"./index-Ch2-qKbM.js";import"./index-CfHqqt8-.js";import"./chartDataContext-unc28mDj.js";import"./axisSelectors-DVcHIbCr.js";import"./redux-toolkit.esm-CRsnA5u2.js";import"./polarAxisSelectors-Diz4bXtK.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-W9YKZG52.js";import"./RechartsWrapper-S6QvhnWJ.js";import"./index-4JoHcLgc.js";import"./index-QUMGj96c.js";import"./renderedTicksSlice-8gNpRCZx.js";import"./index-CQ4de5om.js";import"./fillDefinitions-tNIqIIiM.js";import"./CartesianChart-B8lz9SED.js";import"./CategoricalChart-Dg2KcAPX.js";import"./getRadiusAndStrokeWidthFromDot-BUrZdoYM.js";import"./Curve-Dy83wjen.js";import"./types-Bv-2UJcW.js";import"./step-Bgp__kIG.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-C4WgXsvk.js";import"./dataEntryStyles-MtPEmRD-.js";import"./Label-CLCn3YXH.js";import"./ActivePoints-BV52Nj1f.js";import"./Dot-DRo6mmMO.js";import"./activeStyles-rRgCVYOI.js";import"./useAnimationId-DAgGIdW9.js";import"./Symbols-CAIctr_a.js";import"./symbol-DQG3O3V0.js";import"./ErrorBarContext-DHkYNe-U.js";import"./SetGraphicalItem-D6qtTAug.js";import"./ActiveShapeUtils-BbUn4DnO.js";import"./useEffectiveDataKey-Dsr2DoWu.js";import"./CartesianAxis-BnyZat7z.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./CartesianScaleHelper-C9Oze4oB.js";import"./getUniqPayload-0vb-igae.js";import"./uniqBy-B641URGq.js";import"./iteratee-qj1-l8Hb.js";import"./isArguments-C3EsF7Rg.js";import"./Cross-JhA9IBle.js";import"./Rectangle-DuzvtCCp.js";import"./util-Dxo8gN5i.js";import"./Sector-FTgsGYyD.js";const Fe={component:i},a={render:u=>{const[l,h]=g.useState(2),[y,k]=g.useState(5);return e.createElement(e.Fragment,null,e.createElement(B,{width:"100%",height:400},e.createElement(p,{data:c},e.createElement(t,{dataKey:"uv",isAnimationActive:!1}),e.createElement(i,{startIndex:l,endIndex:y,onChange:r=>{k(r.endIndex),h(r.startIndex)},alwaysShowText:!0}))),e.createElement("input",{type:"number","aria-label":"startIndex",value:l,onChange:r=>{const n=Number(r.target.value);Number.isInteger(n)&&h(n)}}),e.createElement("input",{"aria-label":"endIndex",value:y,onChange:r=>{const n=Number(r.target.value);Number.isInteger(n)&&k(n)}}))}},o={render:u=>e.createElement(p,{width:600,height:300,data:c,margin:{top:0,right:0,left:0,bottom:0}},e.createElement(S,{dataKey:"name"}),e.createElement(A,null),e.createElement(d,{strokeDasharray:"3 3"}),e.createElement(R,null),e.createElement(t,{type:"monotone",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8}}),e.createElement(t,{type:"monotone",dataKey:"uv",stroke:"#82ca9d"}),e.createElement(m,{stroke:"red",strokeOpacity:"red",strokeWidth:3,strokeLinecap:"round",y:1e3}),e.createElement(i,{dataKey:"name"},e.createElement(D,null,e.createElement(m,{key:"test",stroke:"red",strokeOpacity:"red",strokeWidth:3,strokeLinecap:"round",y:1e3}),e.createElement(d,{strokeDasharray:"1 1",verticalPoints:[10,20,30],horizontalPoints:[10,20,30]}),e.createElement(t,{type:"monotone",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8}}),e.createElement(t,{type:"monotone",dataKey:"uv",stroke:"#82ca9d"}))),e.createElement(w,null))},s={render:u=>e.createElement(p,{width:600,height:300,data:c},e.createElement(i,null,e.createElement(D,null,e.createElement(m,{key:"test",stroke:"red",strokeOpacity:"red",strokeWidth:3,strokeLinecap:"round",y:1e3}),e.createElement(d,{strokeDasharray:"1 1",verticalPoints:[10,20,30],horizontalPoints:[10,20,30]}),e.createElement(t,{type:"monotone",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8}}),e.createElement(t,{type:"monotone",dataKey:"uv",stroke:"#82ca9d"}))))},je=["ControlledBrush","PanoramicBrush","NoChartBrush"];var v,C,x;a.parameters={...a.parameters,docs:{...(v=a.parameters)==null?void 0:v.docs,source:{originalSource:`{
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

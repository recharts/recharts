import{r as g,R as e}from"./iframe-ClyQm9Hu.js";import{B as s}from"./Brush-D0PKfqg-.js";import{R as B}from"./zIndexSlice-DfMt2igK.js";import{C as p}from"./ComposedChart-h5XJDKgC.js";import{p as c}from"./Page-Cj8EiXz7.js";import{L as t}from"./Line-CiEaHWwI.js";import{L as D}from"./LineChart-B9wHFoOx.js";import{R as m}from"./ReferenceLine-B6BbrNEP.js";import{C as d}from"./CartesianGrid-CJk052AQ.js";import{X as S}from"./XAxis-CcNUqOS1.js";import{Y as A}from"./YAxis-PLDxn9zD.js";import{L as R}from"./Legend-CRECyDwl.js";import{T as w}from"./Tooltip-BJD_PJop.js";import"./preload-helper-Dp1pzeXC.js";import"./Layer-D7GVbr9D.js";import"./resolveDefaultProps-DqTDTo8A.js";import"./get-DkFe6FfX.js";import"./Text-C5UDGpkm.js";import"./ZIndexLayer-D0kHSiPg.js";import"./index-ByqZ55B0.js";import"./index-Bw5DXC3t.js";import"./chartDataContext-y8d7QWeX.js";import"./RechartsWrapper-CVhhxEIN.js";import"./axisSelectors-C0NxymxZ.js";import"./redux-toolkit.esm-BDSKMnq2.js";import"./viewport-Cp0ZMX8L.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-B9bcNGbV.js";import"./index-CXDEXI04.js";import"./renderedTicksSlice-BhSs45Tq.js";import"./index-BHm9qUTC.js";import"./fillDefinitions-gafHASAo.js";import"./zoomAnimationRegistry-FGvZ-4oc.js";import"./getTicks-BJ3-elpJ.js";import"./CategoricalChart-CC4LMy0J.js";import"./CartesianChart-C3GQvk7t.js";import"./once-Cymp7K-m.js";import"./Curve-ByziDCal.js";import"./types-ByTpv0Jb.js";import"./step-ZotAKcbz.js";import"./path-BBMZd4YL.js";import"./useAnimationId-DaUvde8G.js";import"./dataEntryStyles-DUUF-nm_.js";import"./Label-D7MPh_ik.js";import"./ActivePoints-C4njEWkr.js";import"./Dot-yIDEaPPc.js";import"./Symbols-CvgHV1LI.js";import"./symbol-DLI50iZF.js";import"./activeStyles-9-E35Z25.js";import"./ErrorBarContext-AJCq8Esr.js";import"./SetGraphicalItem-hqFUDFlp.js";import"./useIsDotOffScreen-DpsdSj2f.js";import"./ActiveShapeUtils-CN0HfzSN.js";import"./useEffectiveDataKey-Dz00ls3k.js";import"./CartesianScaleHelper-C9Oze4oB.js";import"./CartesianAxis-C85-U-RL.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-DW-weHD6.js";import"./Rectangle-BIsYiJyF.js";import"./util-Dxo8gN5i.js";import"./Sector-ChktJzy8.js";const je={component:s},a={render:u=>{const[l,h]=g.useState(2),[y,k]=g.useState(5);return e.createElement(e.Fragment,null,e.createElement(B,{width:"100%",height:400},e.createElement(p,{data:c},e.createElement(t,{dataKey:"uv",isAnimationActive:!1}),e.createElement(s,{startIndex:l,endIndex:y,onChange:r=>{k(r.endIndex),h(r.startIndex)},alwaysShowText:!0}))),e.createElement("input",{type:"number","aria-label":"startIndex",value:l,onChange:r=>{const n=Number(r.target.value);Number.isInteger(n)&&h(n)}}),e.createElement("input",{"aria-label":"endIndex",value:y,onChange:r=>{const n=Number(r.target.value);Number.isInteger(n)&&k(n)}}))}},o={render:u=>e.createElement(p,{width:600,height:300,data:c,margin:{top:0,right:0,left:0,bottom:0}},e.createElement(S,{dataKey:"name"}),e.createElement(A,null),e.createElement(d,{strokeDasharray:"3 3"}),e.createElement(R,null),e.createElement(t,{type:"monotone",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8}}),e.createElement(t,{type:"monotone",dataKey:"uv",stroke:"#82ca9d"}),e.createElement(m,{stroke:"red",strokeOpacity:"red",strokeWidth:3,strokeLinecap:"round",y:1e3}),e.createElement(s,{dataKey:"name"},e.createElement(D,null,e.createElement(m,{key:"test",stroke:"red",strokeOpacity:"red",strokeWidth:3,strokeLinecap:"round",y:1e3}),e.createElement(d,{strokeDasharray:"1 1",verticalPoints:[10,20,30],horizontalPoints:[10,20,30]}),e.createElement(t,{type:"monotone",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8}}),e.createElement(t,{type:"monotone",dataKey:"uv",stroke:"#82ca9d"}))),e.createElement(w,null))},i={render:u=>e.createElement(p,{width:600,height:300,data:c},e.createElement(s,null,e.createElement(D,null,e.createElement(m,{key:"test",stroke:"red",strokeOpacity:"red",strokeWidth:3,strokeLinecap:"round",y:1e3}),e.createElement(d,{strokeDasharray:"1 1",verticalPoints:[10,20,30],horizontalPoints:[10,20,30]}),e.createElement(t,{type:"monotone",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8}}),e.createElement(t,{type:"monotone",dataKey:"uv",stroke:"#82ca9d"}))))},qe=["ControlledBrush","PanoramicBrush","NoChartBrush"];var v,C,x;a.parameters={...a.parameters,docs:{...(v=a.parameters)==null?void 0:v.docs,source:{originalSource:`{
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

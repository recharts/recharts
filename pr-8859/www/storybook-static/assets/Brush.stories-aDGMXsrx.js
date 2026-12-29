import{r as g,R as e}from"./iframe-CSYbsnRZ.js";import{B as s}from"./Brush-QOEbQjPL.js";import{R as B}from"./zIndexSlice-BZRjrftc.js";import{C as p}from"./ComposedChart-D54tu_tT.js";import{p as c}from"./Page-Cj8EiXz7.js";import{L as t}from"./Line-C2PaWgex.js";import{L as D}from"./LineChart-BFSbJMKB.js";import{R as m}from"./ReferenceLine-C971bqAM.js";import{C as d}from"./CartesianGrid-C83Zq1Nr.js";import{X as S}from"./XAxis-CGWUrTA1.js";import{Y as A}from"./YAxis-Cs-1l8fn.js";import{L as R}from"./Legend-CI5FY_9-.js";import{T as w}from"./Tooltip-p_ZvW5rT.js";import"./preload-helper-Dp1pzeXC.js";import"./Layer-B28sm5JX.js";import"./resolveDefaultProps-W4IkhYr-.js";import"./get-DkFe6FfX.js";import"./Text-DbLetFU0.js";import"./ZIndexLayer-vO6FOyeH.js";import"./index-DVj5b6P5.js";import"./index-Do1h1M-k.js";import"./chartDataContext-D_BzBxFh.js";import"./RechartsWrapper-C1W3xKPZ.js";import"./axisSelectors-DrxA-jMo.js";import"./redux-toolkit.esm-xOZQZQtP.js";import"./viewport-DCkuO9OJ.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-BPL8ULRm.js";import"./index-CSzeP254.js";import"./renderedTicksSlice-8bd7mGcK.js";import"./index-BLS8yhVN.js";import"./fillDefinitions-DX0xAMMr.js";import"./zoomAnimationRegistry-DZLyU1hy.js";import"./getTicks-DhD-bLb4.js";import"./CategoricalChart-AD8jwDFw.js";import"./CartesianChart-BSPrTgQM.js";import"./once-Cymp7K-m.js";import"./Curve-BdPxvokL.js";import"./types-C32iagKU.js";import"./step-CMXzN6P-.js";import"./path-BBMZd4YL.js";import"./useAnimationId-OZluSlqI.js";import"./dataEntryStyles-b55HGHKA.js";import"./Label-CHJq413w.js";import"./ActivePoints-CHRiiXxK.js";import"./Dot-DGmPTIuk.js";import"./Symbols-DRCXuO2k.js";import"./symbol-DlqVlgjP.js";import"./activeStyles-B9bO2kC4.js";import"./ErrorBarContext-BJ-BModZ.js";import"./SetGraphicalItem-B-DVTOZs.js";import"./useIsDotOffScreen--qVYAvDw.js";import"./ActiveShapeUtils-D3ZU4ddg.js";import"./useEffectiveDataKey-CufRAcIw.js";import"./CartesianScaleHelper-C9Oze4oB.js";import"./CartesianAxis-DxWXv2Rr.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-BxO-GI94.js";import"./Rectangle-BPg-uMVz.js";import"./util-Dxo8gN5i.js";import"./Sector-BKT9lt-s.js";const je={component:s},a={render:u=>{const[l,h]=g.useState(2),[y,k]=g.useState(5);return e.createElement(e.Fragment,null,e.createElement(B,{width:"100%",height:400},e.createElement(p,{data:c},e.createElement(t,{dataKey:"uv",isAnimationActive:!1}),e.createElement(s,{startIndex:l,endIndex:y,onChange:r=>{k(r.endIndex),h(r.startIndex)},alwaysShowText:!0}))),e.createElement("input",{type:"number","aria-label":"startIndex",value:l,onChange:r=>{const n=Number(r.target.value);Number.isInteger(n)&&h(n)}}),e.createElement("input",{"aria-label":"endIndex",value:y,onChange:r=>{const n=Number(r.target.value);Number.isInteger(n)&&k(n)}}))}},o={render:u=>e.createElement(p,{width:600,height:300,data:c,margin:{top:0,right:0,left:0,bottom:0}},e.createElement(S,{dataKey:"name"}),e.createElement(A,null),e.createElement(d,{strokeDasharray:"3 3"}),e.createElement(R,null),e.createElement(t,{type:"monotone",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8}}),e.createElement(t,{type:"monotone",dataKey:"uv",stroke:"#82ca9d"}),e.createElement(m,{stroke:"red",strokeOpacity:"red",strokeWidth:3,strokeLinecap:"round",y:1e3}),e.createElement(s,{dataKey:"name"},e.createElement(D,null,e.createElement(m,{key:"test",stroke:"red",strokeOpacity:"red",strokeWidth:3,strokeLinecap:"round",y:1e3}),e.createElement(d,{strokeDasharray:"1 1",verticalPoints:[10,20,30],horizontalPoints:[10,20,30]}),e.createElement(t,{type:"monotone",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8}}),e.createElement(t,{type:"monotone",dataKey:"uv",stroke:"#82ca9d"}))),e.createElement(w,null))},i={render:u=>e.createElement(p,{width:600,height:300,data:c},e.createElement(s,null,e.createElement(D,null,e.createElement(m,{key:"test",stroke:"red",strokeOpacity:"red",strokeWidth:3,strokeLinecap:"round",y:1e3}),e.createElement(d,{strokeDasharray:"1 1",verticalPoints:[10,20,30],horizontalPoints:[10,20,30]}),e.createElement(t,{type:"monotone",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8}}),e.createElement(t,{type:"monotone",dataKey:"uv",stroke:"#82ca9d"}))))},qe=["ControlledBrush","PanoramicBrush","NoChartBrush"];var v,C,x;a.parameters={...a.parameters,docs:{...(v=a.parameters)==null?void 0:v.docs,source:{originalSource:`{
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

import{r as g,R as e}from"./iframe-BV3uPq3Z.js";import{B as s}from"./Brush-BM8tTteE.js";import{R as B}from"./zIndexSlice-DOGfxn9T.js";import{C as p}from"./ComposedChart-D6pAJoYh.js";import{p as c}from"./Page-Cj8EiXz7.js";import{L as t}from"./Line-D8HCoTzk.js";import{L as D}from"./LineChart-C7RCTEOX.js";import{R as m}from"./ReferenceLine-C3tkA-EB.js";import{C as d}from"./CartesianGrid-xT9Vay_h.js";import{X as S}from"./XAxis-LupphGzb.js";import{Y as A}from"./YAxis-4L4OejKu.js";import{L as R}from"./Legend-CtQVFPxh.js";import{T as w}from"./Tooltip-DE_3idNy.js";import"./preload-helper-Dp1pzeXC.js";import"./Layer-v8FGsGER.js";import"./resolveDefaultProps-1RM_cW0V.js";import"./get-cmkoey9f.js";import"./Text-CYeMfyDS.js";import"./ZIndexLayer-D6SPdl2O.js";import"./index-Ch6ycLiO.js";import"./index-fewoIw0k.js";import"./chartDataContext-DwguIrad.js";import"./axisSelectors-BlaCygCG.js";import"./redux-toolkit.esm-NLEvpZ5x.js";import"./polarAxisSelectors-DCU15e9B.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BrHYtsGv.js";import"./RechartsWrapper-DdufEpzM.js";import"./index-D6OiTUF4.js";import"./index-BR_xgLs4.js";import"./renderedTicksSlice-DPJscTdZ.js";import"./index-q-WPP4U6.js";import"./fillDefinitions-DM11dGE_.js";import"./CartesianChart-DvW27bXR.js";import"./CategoricalChart-BF4nUuRe.js";import"./getRadiusAndStrokeWidthFromDot-CavP3Uii.js";import"./Curve-BU66ntO1.js";import"./types-NsiM-6Or.js";import"./step-DE_Gk9il.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-BWn6OreW.js";import"./dataEntryStyles-BqnDYU2f.js";import"./Label-Bcq65vzu.js";import"./ActivePoints-QL5PLtHp.js";import"./Dot-CvBtiTF2.js";import"./activeStyles-BvqS5Nop.js";import"./useAnimationId-fyBAxvoZ.js";import"./Symbols-3xEX52FK.js";import"./symbol-DDfQQwEI.js";import"./ErrorBarContext-CooD7JqB.js";import"./SetGraphicalItem-brin6YPv.js";import"./ActiveShapeUtils-rQVSMS5d.js";import"./useEffectiveDataKey-CL8f3Iug.js";import"./CartesianAxis-BfZbT-m9.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./CartesianScaleHelper-C9Oze4oB.js";import"./getUniqPayload-BsJggR4O.js";import"./uniqBy-scdDexh5.js";import"./iteratee-DVFN373N.js";import"./isArguments-D_mRQkS-.js";import"./Cross-DRAzooDd.js";import"./Rectangle-BWr6kj36.js";import"./util-Dxo8gN5i.js";import"./Sector-C6KDl97W.js";const je={component:s},a={render:u=>{const[l,h]=g.useState(2),[y,k]=g.useState(5);return e.createElement(e.Fragment,null,e.createElement(B,{width:"100%",height:400},e.createElement(p,{data:c},e.createElement(t,{dataKey:"uv",isAnimationActive:!1}),e.createElement(s,{startIndex:l,endIndex:y,onChange:r=>{k(r.endIndex),h(r.startIndex)},alwaysShowText:!0}))),e.createElement("input",{type:"number","aria-label":"startIndex",value:l,onChange:r=>{const n=Number(r.target.value);Number.isInteger(n)&&h(n)}}),e.createElement("input",{"aria-label":"endIndex",value:y,onChange:r=>{const n=Number(r.target.value);Number.isInteger(n)&&k(n)}}))}},o={render:u=>e.createElement(p,{width:600,height:300,data:c,margin:{top:0,right:0,left:0,bottom:0}},e.createElement(S,{dataKey:"name"}),e.createElement(A,null),e.createElement(d,{strokeDasharray:"3 3"}),e.createElement(R,null),e.createElement(t,{type:"monotone",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8}}),e.createElement(t,{type:"monotone",dataKey:"uv",stroke:"#82ca9d"}),e.createElement(m,{stroke:"red",strokeOpacity:"red",strokeWidth:3,strokeLinecap:"round",y:1e3}),e.createElement(s,{dataKey:"name"},e.createElement(D,null,e.createElement(m,{key:"test",stroke:"red",strokeOpacity:"red",strokeWidth:3,strokeLinecap:"round",y:1e3}),e.createElement(d,{strokeDasharray:"1 1",verticalPoints:[10,20,30],horizontalPoints:[10,20,30]}),e.createElement(t,{type:"monotone",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8}}),e.createElement(t,{type:"monotone",dataKey:"uv",stroke:"#82ca9d"}))),e.createElement(w,null))},i={render:u=>e.createElement(p,{width:600,height:300,data:c},e.createElement(s,null,e.createElement(D,null,e.createElement(m,{key:"test",stroke:"red",strokeOpacity:"red",strokeWidth:3,strokeLinecap:"round",y:1e3}),e.createElement(d,{strokeDasharray:"1 1",verticalPoints:[10,20,30],horizontalPoints:[10,20,30]}),e.createElement(t,{type:"monotone",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8}}),e.createElement(t,{type:"monotone",dataKey:"uv",stroke:"#82ca9d"}))))},qe=["ControlledBrush","PanoramicBrush","NoChartBrush"];var v,C,x;a.parameters={...a.parameters,docs:{...(v=a.parameters)==null?void 0:v.docs,source:{originalSource:`{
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

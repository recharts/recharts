import{r as g,R as e}from"./iframe-CuNSiuYt.js";import{B as s}from"./Brush-CZWNmJPo.js";import{R as B}from"./zIndexSlice-Cc7xggiV.js";import{C as p}from"./ComposedChart-CKKqLtIA.js";import{p as c}from"./Page-Cj8EiXz7.js";import{L as t}from"./Line-BKzFi3ba.js";import{L as D}from"./LineChart-Buq6P1e6.js";import{R as m}from"./ReferenceLine-ClYo0hrK.js";import{C as d}from"./CartesianGrid-B4vrAzFj.js";import{X as S}from"./XAxis-COz_3JiT.js";import{Y as A}from"./YAxis-BZkq0ljo.js";import{L as R}from"./Legend-DRYaZWqE.js";import{T as w}from"./Tooltip-R5mU7kcD.js";import"./preload-helper-Dp1pzeXC.js";import"./Layer-AHpcJDok.js";import"./resolveDefaultProps-C9MEJZTJ.js";import"./get-DkFe6FfX.js";import"./Text-DFWz2ifN.js";import"./ZIndexLayer-KUGrHpSc.js";import"./index-DpSgKF8g.js";import"./index-D1uoICac.js";import"./chartDataContext-ADO8M4Mx.js";import"./RechartsWrapper-C_ZEtyMR.js";import"./axisSelectors-BqyPZ_B5.js";import"./redux-toolkit.esm-YkPLmGyQ.js";import"./viewport-uVLi2Now.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-C3WnY3HV.js";import"./index-9PdHD_QD.js";import"./renderedTicksSlice-BrukPISm.js";import"./index-0jC2nm-o.js";import"./fillDefinitions-CQ8G3OJb.js";import"./zoomAnimationRegistry-DNBrsMIi.js";import"./getTicks-DywpXqrP.js";import"./CategoricalChart-DSD3K0Mv.js";import"./CartesianChart-MPXcqJ1y.js";import"./once-Cymp7K-m.js";import"./Curve-CyVOutF4.js";import"./types-D_ggksNf.js";import"./step-Cu5HHFAw.js";import"./path-BBMZd4YL.js";import"./useAnimationId-CMqlFmYP.js";import"./dataEntryStyles-CytFVv5c.js";import"./Label-DC2hEzNi.js";import"./ActivePoints-DFfRcxCR.js";import"./Dot-CJvph6ta.js";import"./Symbols-B6nhh0zp.js";import"./symbol-D8GUTbHh.js";import"./activeStyles-DMv41OrZ.js";import"./ErrorBarContext-B9SAivO4.js";import"./SetGraphicalItem-DEFY0Z6Q.js";import"./useIsDotOffScreen-BtXqGePo.js";import"./ActiveShapeUtils-CTbaohPi.js";import"./useEffectiveDataKey-CzoCNsW1.js";import"./CartesianScaleHelper-C9Oze4oB.js";import"./CartesianAxis-982ujUMh.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-B16iIWTH.js";import"./Rectangle-DE7_fkHa.js";import"./util-Dxo8gN5i.js";import"./Sector-DLfYXsgN.js";const je={component:s},a={render:u=>{const[l,h]=g.useState(2),[y,k]=g.useState(5);return e.createElement(e.Fragment,null,e.createElement(B,{width:"100%",height:400},e.createElement(p,{data:c},e.createElement(t,{dataKey:"uv",isAnimationActive:!1}),e.createElement(s,{startIndex:l,endIndex:y,onChange:r=>{k(r.endIndex),h(r.startIndex)},alwaysShowText:!0}))),e.createElement("input",{type:"number","aria-label":"startIndex",value:l,onChange:r=>{const n=Number(r.target.value);Number.isInteger(n)&&h(n)}}),e.createElement("input",{"aria-label":"endIndex",value:y,onChange:r=>{const n=Number(r.target.value);Number.isInteger(n)&&k(n)}}))}},o={render:u=>e.createElement(p,{width:600,height:300,data:c,margin:{top:0,right:0,left:0,bottom:0}},e.createElement(S,{dataKey:"name"}),e.createElement(A,null),e.createElement(d,{strokeDasharray:"3 3"}),e.createElement(R,null),e.createElement(t,{type:"monotone",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8}}),e.createElement(t,{type:"monotone",dataKey:"uv",stroke:"#82ca9d"}),e.createElement(m,{stroke:"red",strokeOpacity:"red",strokeWidth:3,strokeLinecap:"round",y:1e3}),e.createElement(s,{dataKey:"name"},e.createElement(D,null,e.createElement(m,{key:"test",stroke:"red",strokeOpacity:"red",strokeWidth:3,strokeLinecap:"round",y:1e3}),e.createElement(d,{strokeDasharray:"1 1",verticalPoints:[10,20,30],horizontalPoints:[10,20,30]}),e.createElement(t,{type:"monotone",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8}}),e.createElement(t,{type:"monotone",dataKey:"uv",stroke:"#82ca9d"}))),e.createElement(w,null))},i={render:u=>e.createElement(p,{width:600,height:300,data:c},e.createElement(s,null,e.createElement(D,null,e.createElement(m,{key:"test",stroke:"red",strokeOpacity:"red",strokeWidth:3,strokeLinecap:"round",y:1e3}),e.createElement(d,{strokeDasharray:"1 1",verticalPoints:[10,20,30],horizontalPoints:[10,20,30]}),e.createElement(t,{type:"monotone",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8}}),e.createElement(t,{type:"monotone",dataKey:"uv",stroke:"#82ca9d"}))))},qe=["ControlledBrush","PanoramicBrush","NoChartBrush"];var v,C,x;a.parameters={...a.parameters,docs:{...(v=a.parameters)==null?void 0:v.docs,source:{originalSource:`{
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

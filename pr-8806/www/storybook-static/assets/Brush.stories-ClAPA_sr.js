import{r as g,R as e}from"./iframe-B5PIMhaO.js";import{B as s}from"./Brush-FPy5RKOF.js";import{R as B}from"./zIndexSlice-DG3QQYQ_.js";import{C as p}from"./ComposedChart-CWtZ5fuG.js";import{p as c}from"./Page-Cj8EiXz7.js";import{L as t}from"./Line-C9rdRU9l.js";import{L as D}from"./LineChart-BZVx_4-y.js";import{R as m}from"./ReferenceLine-B5kyOBOt.js";import{C as d}from"./CartesianGrid-DnVBJBw4.js";import{X as S}from"./XAxis-BIuK5US-.js";import{Y as A}from"./YAxis-BEMLsYag.js";import{L as R}from"./Legend-BVCq3dUi.js";import{T as w}from"./Tooltip-DvbZkp0X.js";import"./preload-helper-Dp1pzeXC.js";import"./Layer-Dknfundc.js";import"./resolveDefaultProps-BvRQ5GC2.js";import"./get-DkFe6FfX.js";import"./Text-wqU9-XbC.js";import"./ZIndexLayer-CdIHwnAB.js";import"./index-CluwFTu_.js";import"./index-D9TBnxl1.js";import"./chartDataContext-BoV20NFA.js";import"./RechartsWrapper-BRUF3hpR.js";import"./axisSelectors-DozcqWHe.js";import"./redux-toolkit.esm-DS0RrPre.js";import"./viewport-BWZ6fjbP.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-fSG8WKK1.js";import"./index-D836eFXJ.js";import"./renderedTicksSlice-cb_Ll5co.js";import"./index-Bal3-ZBs.js";import"./fillDefinitions-CY2ZwvAT.js";import"./zoomAnimationRegistry-krozGg96.js";import"./getTicks-CbDZQY7T.js";import"./CategoricalChart-CGjmywrO.js";import"./CartesianChart-DLnkWsKM.js";import"./once-Cymp7K-m.js";import"./Curve-Cxdrmgji.js";import"./types-DqPeCamK.js";import"./step-D7sij32V.js";import"./path-BBMZd4YL.js";import"./useAnimationId-ZKpYxT6V.js";import"./dataEntryStyles-D58zXSBU.js";import"./Label-Bm1FeSNs.js";import"./ActivePoints-YqdHkuxm.js";import"./Dot-qB1pTEEq.js";import"./Symbols-CYtRCA8H.js";import"./symbol-DdX7htoy.js";import"./activeStyles-DuFeQuBE.js";import"./ErrorBarContext-Cx_lfvtT.js";import"./SetGraphicalItem-BCQO-gqK.js";import"./useIsDotOffScreen-CNxrPdT1.js";import"./ActiveShapeUtils-Bs8b6uGf.js";import"./useEffectiveDataKey-qinnSO25.js";import"./CartesianScaleHelper-C9Oze4oB.js";import"./CartesianAxis-oBNZ1iS_.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-Dbw0dCPE.js";import"./Rectangle-CP0-9zFo.js";import"./util-Dxo8gN5i.js";import"./Sector-DGEaZHOA.js";const je={component:s},a={render:u=>{const[l,h]=g.useState(2),[y,k]=g.useState(5);return e.createElement(e.Fragment,null,e.createElement(B,{width:"100%",height:400},e.createElement(p,{data:c},e.createElement(t,{dataKey:"uv",isAnimationActive:!1}),e.createElement(s,{startIndex:l,endIndex:y,onChange:r=>{k(r.endIndex),h(r.startIndex)},alwaysShowText:!0}))),e.createElement("input",{type:"number","aria-label":"startIndex",value:l,onChange:r=>{const n=Number(r.target.value);Number.isInteger(n)&&h(n)}}),e.createElement("input",{"aria-label":"endIndex",value:y,onChange:r=>{const n=Number(r.target.value);Number.isInteger(n)&&k(n)}}))}},o={render:u=>e.createElement(p,{width:600,height:300,data:c,margin:{top:0,right:0,left:0,bottom:0}},e.createElement(S,{dataKey:"name"}),e.createElement(A,null),e.createElement(d,{strokeDasharray:"3 3"}),e.createElement(R,null),e.createElement(t,{type:"monotone",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8}}),e.createElement(t,{type:"monotone",dataKey:"uv",stroke:"#82ca9d"}),e.createElement(m,{stroke:"red",strokeOpacity:"red",strokeWidth:3,strokeLinecap:"round",y:1e3}),e.createElement(s,{dataKey:"name"},e.createElement(D,null,e.createElement(m,{key:"test",stroke:"red",strokeOpacity:"red",strokeWidth:3,strokeLinecap:"round",y:1e3}),e.createElement(d,{strokeDasharray:"1 1",verticalPoints:[10,20,30],horizontalPoints:[10,20,30]}),e.createElement(t,{type:"monotone",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8}}),e.createElement(t,{type:"monotone",dataKey:"uv",stroke:"#82ca9d"}))),e.createElement(w,null))},i={render:u=>e.createElement(p,{width:600,height:300,data:c},e.createElement(s,null,e.createElement(D,null,e.createElement(m,{key:"test",stroke:"red",strokeOpacity:"red",strokeWidth:3,strokeLinecap:"round",y:1e3}),e.createElement(d,{strokeDasharray:"1 1",verticalPoints:[10,20,30],horizontalPoints:[10,20,30]}),e.createElement(t,{type:"monotone",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8}}),e.createElement(t,{type:"monotone",dataKey:"uv",stroke:"#82ca9d"}))))},qe=["ControlledBrush","PanoramicBrush","NoChartBrush"];var v,C,x;a.parameters={...a.parameters,docs:{...(v=a.parameters)==null?void 0:v.docs,source:{originalSource:`{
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

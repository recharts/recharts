import{r as g,R as e}from"./iframe-ieYBWTn6.js";import{B as i}from"./Brush-iKGebVjl.js";import{R as B}from"./zIndexSlice-pqhXpRLi.js";import{C as p}from"./ComposedChart-BTbKSRWG.js";import{p as c}from"./Page-Cj8EiXz7.js";import{L as t}from"./Line-CVeovP5l.js";import{L as D}from"./LineChart-CI4EOtqD.js";import{R as m}from"./ReferenceLine-BvLXqjPK.js";import{C as d}from"./CartesianGrid-Bk3ssLCt.js";import{X as S}from"./XAxis-DDZAAiAX.js";import{Y as A}from"./YAxis-JC0oKklN.js";import{L as R}from"./Legend-CLUeOxaL.js";import{T as w}from"./Tooltip-BqfY46AU.js";import"./preload-helper-Dp1pzeXC.js";import"./axisSelectors-8_m_deUC.js";import"./redux-toolkit.esm-CHCdqMSX.js";import"./index-A8M7zU8Q.js";import"./index-ByBvgXaf.js";import"./get-DleaNqK5.js";import"./resolveDefaultProps-BCmnxFMc.js";import"./polarAxisSelectors-DutgliCu.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./Layer-D314bt9I.js";import"./Text-CpKDO70S.js";import"./ZIndexLayer-DIeNs9T1.js";import"./chartDataContext-6dY60kkl.js";import"./fillDefinitions-B0Rbvc-a.js";import"./RechartsWrapper-DbX1ILWm.js";import"./index-DEYZTl1e.js";import"./index-CboyX24T.js";import"./renderedTicksSlice-CXsOVUZ5.js";import"./index-hiAskVMN.js";import"./CartesianChart-DPlMYqeS.js";import"./CategoricalChart-D_oCqT60.js";import"./getRadiusAndStrokeWidthFromDot-DXka_Cwe.js";import"./Curve-B5D59iUy.js";import"./types-BbIMOpzU.js";import"./step-D7BnBMK1.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-CePj-01b.js";import"./useAnimationId-StBRDMOK.js";import"./dataEntryStyles-Dx0xFJWQ.js";import"./Label-CaXWeTAD.js";import"./ActivePoints-CzfFGlPJ.js";import"./Dot-C04efP18.js";import"./activeStyles-CT3cOusV.js";import"./Symbols-CnQNREmm.js";import"./symbol-tp9ePVaP.js";import"./ErrorBarContext-Cd0fniwX.js";import"./SetGraphicalItem-CEn_gzGV.js";import"./ActiveShapeUtils-DLAsND50.js";import"./useEffectiveDataKey-B9nV70rL.js";import"./CartesianAxis-CFOhqtP9.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./tags-DEgQpUev.js";import"./CartesianScaleHelper-C9Oze4oB.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-TzAlvn0s.js";import"./Rectangle-DLdCQozY.js";import"./util-Dxo8gN5i.js";import"./Sector-C3SJEkP6.js";const Ye={component:i},a={render:u=>{const[l,h]=g.useState(2),[y,k]=g.useState(5);return e.createElement(e.Fragment,null,e.createElement(B,{width:"100%",height:400},e.createElement(p,{data:c},e.createElement(t,{dataKey:"uv",isAnimationActive:!1}),e.createElement(i,{startIndex:l,endIndex:y,onChange:r=>{k(r.endIndex),h(r.startIndex)},alwaysShowText:!0}))),e.createElement("input",{type:"number","aria-label":"startIndex",value:l,onChange:r=>{const n=Number(r.target.value);Number.isInteger(n)&&h(n)}}),e.createElement("input",{"aria-label":"endIndex",value:y,onChange:r=>{const n=Number(r.target.value);Number.isInteger(n)&&k(n)}}))}},o={render:u=>e.createElement(p,{width:600,height:300,data:c,margin:{top:0,right:0,left:0,bottom:0}},e.createElement(S,{dataKey:"name"}),e.createElement(A,null),e.createElement(d,{strokeDasharray:"3 3"}),e.createElement(R,null),e.createElement(t,{type:"monotone",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8}}),e.createElement(t,{type:"monotone",dataKey:"uv",stroke:"#82ca9d"}),e.createElement(m,{stroke:"red",strokeOpacity:"red",strokeWidth:3,strokeLinecap:"round",y:1e3}),e.createElement(i,{dataKey:"name"},e.createElement(D,null,e.createElement(m,{key:"test",stroke:"red",strokeOpacity:"red",strokeWidth:3,strokeLinecap:"round",y:1e3}),e.createElement(d,{strokeDasharray:"1 1",verticalPoints:[10,20,30],horizontalPoints:[10,20,30]}),e.createElement(t,{type:"monotone",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8}}),e.createElement(t,{type:"monotone",dataKey:"uv",stroke:"#82ca9d"}))),e.createElement(w,null))},s={render:u=>e.createElement(p,{width:600,height:300,data:c},e.createElement(i,null,e.createElement(D,null,e.createElement(m,{key:"test",stroke:"red",strokeOpacity:"red",strokeWidth:3,strokeLinecap:"round",y:1e3}),e.createElement(d,{strokeDasharray:"1 1",verticalPoints:[10,20,30],horizontalPoints:[10,20,30]}),e.createElement(t,{type:"monotone",dataKey:"pv",stroke:"#8884d8",activeDot:{r:8}}),e.createElement(t,{type:"monotone",dataKey:"uv",stroke:"#82ca9d"}))))},Fe=["ControlledBrush","PanoramicBrush","NoChartBrush"];var v,C,x;a.parameters={...a.parameters,docs:{...(v=a.parameters)==null?void 0:v.docs,source:{originalSource:`{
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
}`,...(K=(b=s.parameters)==null?void 0:b.docs)==null?void 0:K.source}}};export{a as ControlledBrush,s as NoChartBrush,o as PanoramicBrush,Fe as __namedExportsOrder,Ye as default};

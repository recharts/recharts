import{r as p,R as t}from"./iframe-DNdzrKhj.js";import{L as n}from"./LineChart-37SKLZ8h.js";import{R as s}from"./zIndexSlice-CNA4Gl1E.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-ECZt2z37.js";import{X as d}from"./XAxis-C6LV7B6p.js";import{Y as y}from"./YAxis-hYjckEXQ.js";import{L as u}from"./Legend-C1F30AEh.js";import{L as h}from"./Line-Ofd1Sjbw.js";import{T as g}from"./Tooltip-DW6fK1bG.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-DPwkkq3y.js";import"./resolveDefaultProps-ZBCpq4pS.js";import"./get-CjriyByo.js";import"./axisSelectors-CPFKrqYT.js";import"./redux-toolkit.esm-CccEhPY9.js";import"./index-CtmSW5oF.js";import"./index-Dl4SQqYe.js";import"./polarAxisSelectors-yECe7OPR.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DJ6oKgXZ.js";import"./index-Bi7ONOiL.js";import"./index-u37dUSfL.js";import"./renderedTicksSlice-DBDvl52h.js";import"./index-m3GXB2ul.js";import"./fillDefinitions-Bn21y1w3.js";import"./CartesianChart-Cvnw6_Vf.js";import"./chartDataContext-DWQWeNzh.js";import"./CategoricalChart-ocXCtci7.js";import"./CartesianAxis-B5qa9Wyb.js";import"./Layer-ByTosTyH.js";import"./Text-DJP2phQE.js";import"./ZIndexLayer-Bbmz5G9-.js";import"./Label-DuS4YMnA.js";import"./types-BMsdP9lx.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./Symbols-CXaQTq_Q.js";import"./symbol-BXn1GNAo.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-QI8U57lV.js";import"./uniqBy-Bvvr7_uB.js";import"./iteratee-DVHGosLD.js";import"./isArguments-yB-y1yaH.js";import"./getRadiusAndStrokeWidthFromDot-JlvH6XA_.js";import"./Curve-D4u3Dzo2.js";import"./step-yYlK3nU1.js";import"./dataEntryStyles-CaNaJw-k.js";import"./ActivePoints-DqtK8ntG.js";import"./Dot-Dez7eKFb.js";import"./activeStyles-7CchiulH.js";import"./useAnimationId-5T8XxMA-.js";import"./ErrorBarContext-x4651Olv.js";import"./SetGraphicalItem-C1Tm2U8t.js";import"./ActiveShapeUtils-DQTSFVxb.js";import"./useEffectiveDataKey-BldcjAv0.js";import"./Cross-DA0dhRzX.js";import"./Rectangle-B4RLCDas.js";import"./util-Dxo8gN5i.js";import"./Sector-BMK8cOxL.js";const Lt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},wt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
  render: () => {
    const [dataKey, setDataKey] = useState('pv');
    return <>
        <button type="button" onClick={() => {
        if (dataKey === 'pv') {
          setDataKey('uv');
        } else {
          setDataKey('pv');
        }
      }}>
          Change Data Key
        </button>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart width={500} height={400} data={pageData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Legend />
            <Line type="monotone" dataKey={dataKey} stroke="#8884d8" activeDot={{
            r: 8
          }} />
            <Tooltip />
          </LineChart>
        </ResponsiveContainer>
      </>;
  }
}`,...(m=(i=e.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};export{e as ToggleBetweenDataKeys,wt as __namedExportsOrder,Lt as default};

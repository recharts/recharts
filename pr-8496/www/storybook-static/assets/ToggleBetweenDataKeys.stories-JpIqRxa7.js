import{r as p,R as t}from"./iframe-C_6BDJOA.js";import{L as n}from"./LineChart-DvfuVpZE.js";import{R as s}from"./zIndexSlice-DiLkWL0U.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-XOJaFko8.js";import{X as d}from"./XAxis-gEzW0p60.js";import{Y as y}from"./YAxis-CrfnFu3K.js";import{L as u}from"./Legend-C6trKxL9.js";import{L as h}from"./Line-BFxp9aEk.js";import{T as g}from"./Tooltip-CEoHYrw1.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-CYM287mw.js";import"./resolveDefaultProps-De88cT5C.js";import"./get-cmkoey9f.js";import"./axisSelectors-ZzaxnRG9.js";import"./redux-toolkit.esm-DCoCIxcG.js";import"./index-BTkRzgzL.js";import"./index-DNbLWeIT.js";import"./polarAxisSelectors-CgEMcRpg.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-COo-5mUm.js";import"./index-CJq-pEsS.js";import"./index-CGjq_sgr.js";import"./renderedTicksSlice-1dKL1LxD.js";import"./index-Dw6pRj_L.js";import"./fillDefinitions-JZCbMWbG.js";import"./CartesianChart-i7Ih79-y.js";import"./chartDataContext-C_d4Ue9W.js";import"./CategoricalChart-Ba61VNO_.js";import"./CartesianAxis-ZLZ0ToR4.js";import"./Layer-B0vt_DHR.js";import"./Text-BPlTzEdv.js";import"./ZIndexLayer-BZ9ItaCV.js";import"./Label-DrsLfH4m.js";import"./types-CldzI1so.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-CBYUI5G4.js";import"./symbol-KpAeN-gE.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-D8GVvkGQ.js";import"./uniqBy-DVJtGjsg.js";import"./iteratee-BQ1CVYB8.js";import"./isArguments-CajpvG9w.js";import"./getRadiusAndStrokeWidthFromDot-Ck5XpWEY.js";import"./Curve-CzYLqnGI.js";import"./step-PjvSxoOB.js";import"./useZoomAwareAnimation-BXnmmtrF.js";import"./dataEntryStyles-BvwWeU3f.js";import"./ActivePoints-KWZJ0yfF.js";import"./Dot-CugENm2B.js";import"./activeStyles-DbGvNQUm.js";import"./useAnimationId-Ba0--UMm.js";import"./ErrorBarContext-mbp79UiM.js";import"./SetGraphicalItem-BFLAM1ml.js";import"./ActiveShapeUtils-B5_sFJuT.js";import"./useEffectiveDataKey-BrdScKwN.js";import"./Cross-BFzmdtEB.js";import"./Rectangle-Dy5Me59q.js";import"./util-Dxo8gN5i.js";import"./Sector-BEnrBCrg.js";const Lt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},wt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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

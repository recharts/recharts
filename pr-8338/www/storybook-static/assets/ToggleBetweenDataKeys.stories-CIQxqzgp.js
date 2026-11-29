import{r as p,R as t}from"./iframe-DfSnZvuz.js";import{L as n}from"./LineChart-BziU_c-I.js";import{R as s}from"./zIndexSlice-DurhdZTT.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-DotKRFMR.js";import{X as d}from"./XAxis-OD8l1KYP.js";import{Y as y}from"./YAxis-DLWMwNMW.js";import{L as u}from"./Legend-BXicRdoM.js";import{L as h}from"./Line-C-Qrs3iR.js";import{T as g}from"./Tooltip-CFfiyeYL.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-CJ2HrhZ4.js";import"./resolveDefaultProps-Dvw24XjR.js";import"./get-CjriyByo.js";import"./axisSelectors-D5wubfzI.js";import"./redux-toolkit.esm-BieXJFIZ.js";import"./index-BMXxWAp8.js";import"./index-CzLjO5NR.js";import"./polarAxisSelectors-C0Yk5CNd.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Q01JIjvs.js";import"./index-CcJVkiYx.js";import"./index-CGWrVlCd.js";import"./renderedTicksSlice-VvBzwVKH.js";import"./index-B9mWq4io.js";import"./fillDefinitions-X7OEgOmG.js";import"./CartesianChart-DzAxZRQI.js";import"./chartDataContext-C7yJWCEM.js";import"./CategoricalChart-BCsSt40e.js";import"./CartesianAxis-CBlfC8_C.js";import"./Layer-B-unh7Kl.js";import"./Text-BE5iEJF9.js";import"./ZIndexLayer-DtkhB6nX.js";import"./Label-3pb1MKpo.js";import"./types-Dn5bkPEL.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./Symbols-CYYvGMRm.js";import"./symbol-5uIg1SL5.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-BBJdxyrj.js";import"./uniqBy-WG6Jcx-m.js";import"./iteratee-CokmgVZA.js";import"./isArguments-yB-y1yaH.js";import"./getRadiusAndStrokeWidthFromDot-_TrPRMVh.js";import"./Curve-BO_C5kan.js";import"./step-DVr4hcMm.js";import"./dataEntryStyles-Dvfl961h.js";import"./ActivePoints-CKTK2rKr.js";import"./Dot-DurokvX_.js";import"./activeStyles-CyR7j75i.js";import"./useAnimationId-7U84hqlj.js";import"./ErrorBarContext-BhdHzI23.js";import"./SetGraphicalItem-Bhb7bUO5.js";import"./ActiveShapeUtils-D-aCjSw5.js";import"./useEffectiveDataKey-W_yl2y27.js";import"./Cross-DEVvgEMm.js";import"./Rectangle-BOspgjqG.js";import"./util-Dxo8gN5i.js";import"./Sector-BjaWVmPV.js";const Lt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},wt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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

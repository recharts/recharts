import{r as p,R as t}from"./iframe-CRVzBHIe.js";import{L as n}from"./LineChart-CVEdlgWS.js";import{R as s}from"./zIndexSlice-DYV5QE0E.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-gFtjAtoB.js";import{X as d}from"./XAxis-Dqj6BWpc.js";import{Y as y}from"./YAxis-D8BAYk9w.js";import{L as u}from"./Legend-CHYpNIMm.js";import{L as h}from"./Line-BF_q-1c9.js";import{T as g}from"./Tooltip-CBXudmFh.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-dSfXBTip.js";import"./resolveDefaultProps-Co53MPaT.js";import"./get-CjriyByo.js";import"./axisSelectors-CjgwW6n_.js";import"./redux-toolkit.esm-BcjMS105.js";import"./index-BlrGY79x.js";import"./index-Do4luDP2.js";import"./polarAxisSelectors-b45e8n48.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-CkB1qrzk.js";import"./index-CwtZ9VWt.js";import"./index-Bdu0HKMr.js";import"./renderedTicksSlice-p328axix.js";import"./index-7KCWF8db.js";import"./fillDefinitions-BK060FQf.js";import"./CartesianChart-Ckv4jqoR.js";import"./chartDataContext-BCoYy4AC.js";import"./CategoricalChart-q8FG1kgl.js";import"./CartesianAxis-DYHaeUos.js";import"./Layer-rlRP3_wE.js";import"./Text-DE-pSbUC.js";import"./ZIndexLayer-ZKIw38Jh.js";import"./Label-Mi0dpLkI.js";import"./types-eRWEAc-i.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./Symbols-HA8-aPzu.js";import"./symbol-DTg4GWSM.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-CpnlQU_a.js";import"./uniqBy-DLzmFNob.js";import"./iteratee-Bhd00t-_.js";import"./isArguments-yB-y1yaH.js";import"./getRadiusAndStrokeWidthFromDot-BXgjnFOw.js";import"./Curve-DFS1Lp1r.js";import"./step-C3J_itjJ.js";import"./dataEntryStyles-CzZb3Rgb.js";import"./ActivePoints-BJhASpgC.js";import"./Dot-Tu9zuQuN.js";import"./activeStyles-BeiT-ThU.js";import"./useAnimationId-BHht8feP.js";import"./ErrorBarContext-CFrU88TG.js";import"./SetGraphicalItem-2-IyUkBS.js";import"./ActiveShapeUtils-DUvmWm-n.js";import"./useEffectiveDataKey-DM4THRn0.js";import"./Cross-DHibdbAB.js";import"./Rectangle-7BQeYa5M.js";import"./util-Dxo8gN5i.js";import"./Sector-D_wdJsgB.js";const Lt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},wt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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

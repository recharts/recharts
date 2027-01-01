import{r as p,R as t}from"./iframe-C0yMigBV.js";import{L as n}from"./LineChart-BJml_AuG.js";import{R as s}from"./zIndexSlice-BO7ZVEXd.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-Ct9Rwg4i.js";import{X as d}from"./XAxis-CczYDDd8.js";import{Y as y}from"./YAxis-DUmta7Kh.js";import{L as u}from"./Legend-D7iweVgd.js";import{L as h}from"./Line--ZGwjBo_.js";import{T as g}from"./Tooltip-CaNV8bqk.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-lGGQadOF.js";import"./resolveDefaultProps-D4VeuPgh.js";import"./get-DkFe6FfX.js";import"./axisSelectors-CBiY5ctr.js";import"./redux-toolkit.esm-Do4wcydz.js";import"./index-DTaNFiwk.js";import"./index-CgWxPj94.js";import"./viewport-DB1Tj4fT.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-M3agsHYe.js";import"./index-DI1q2dHk.js";import"./renderedTicksSlice-C09GZOB8.js";import"./index-YAw5rp_r.js";import"./fillDefinitions-Cfdk8hZA.js";import"./CartesianChart-Cl5-dCYf.js";import"./chartDataContext-D72iHyQ2.js";import"./CategoricalChart-hvHgX9df.js";import"./getTicks-C-NR4bmf.js";import"./Text-CGYokell.js";import"./ZIndexLayer-CTbw6zL7.js";import"./CartesianAxis-a0qjUF0R.js";import"./tags-1ets24TJ.js";import"./Layer-NczUQ-fz.js";import"./Label-Dzw2Fp7O.js";import"./types-DIk0F3-3.js";import"./zoomAnimationRegistry-DWglq-U1.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-CBH5VDC9.js";import"./symbol-CDcg3-ve.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./Curve-DrxZ2CIC.js";import"./step-BW8u4Hag.js";import"./useAnimationId-IrRleIZK.js";import"./dataEntryStyles-G2dOB9i7.js";import"./ActivePoints-DpgCZzC2.js";import"./Dot-CveGX-_h.js";import"./activeStyles-SmXfNkIc.js";import"./ErrorBarContext-DdPjB6-U.js";import"./SetGraphicalItem-Cii6pC0U.js";import"./useIsDotOffScreen-Bi9d-87c.js";import"./ActiveShapeUtils-Cbg910Wn.js";import"./useEffectiveDataKey-C_DxsYVK.js";import"./Cross-dZEeydGt.js";import"./Rectangle-wo31XGi0.js";import"./util-Dxo8gN5i.js";import"./Sector-DbSAFGHl.js";const wt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},xt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(m=(i=e.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};export{e as ToggleBetweenDataKeys,xt as __namedExportsOrder,wt as default};

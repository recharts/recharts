import{r as p,R as t}from"./iframe-ictCHNyT.js";import{L as m}from"./LineChart-Cy9VpIrN.js";import{R as s}from"./zIndexSlice-DjYUX2iu.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-CEHbOnxC.js";import{X as d}from"./XAxis-DQOIvRSX.js";import{Y as y}from"./YAxis-C9bzC0o9.js";import{L as u}from"./Legend-BAhl1GAC.js";import{L as h}from"./Line-CY91JQ9k.js";import{T as g}from"./Tooltip-C_Th4iJL.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-VRA9jgHl.js";import"./resolveDefaultProps-CiASaG_G.js";import"./get-DkFe6FfX.js";import"./axisSelectors-KIYJiDBK.js";import"./redux-toolkit.esm-BGOzl3iC.js";import"./index-DPK2Svme.js";import"./index-E0gFRcaH.js";import"./polarAxisSelectors-CXjsaT0h.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CAyFqS-w.js";import"./index-6l9UZB18.js";import"./renderedTicksSlice-1K0sGoCN.js";import"./index-Bq3d8nIh.js";import"./fillDefinitions-BAel5jiD.js";import"./CartesianChart-CdLpSKnH.js";import"./chartDataContext-5bjR7VoJ.js";import"./CategoricalChart-BRSVDJll.js";import"./CartesianAxis-D8kND-Zu.js";import"./tags-1ets24TJ.js";import"./Layer-BLL7Rb2N.js";import"./Text-BoA2heJz.js";import"./ZIndexLayer-7R_G3qA3.js";import"./Label-FKm0yEkx.js";import"./types-DYHgoH3P.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-DZE2Zsex.js";import"./symbol-DM-dVgOs.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./useIsDotOffScreen-BL7Bk2Wg.js";import"./dataEntryStyles-DV46PUOK.js";import"./Curve-CT5s5DIm.js";import"./step-icVLEgcf.js";import"./useAnimationId-QmEGd9NW.js";import"./ActivePoints-C5BlsxIt.js";import"./Dot-BH5UnWZD.js";import"./activeStyles-Bw51hVMV.js";import"./ErrorBarContext-IKgsXnDv.js";import"./SetGraphicalItem-2i9Bnl__.js";import"./ActiveShapeUtils-DoSE4D0M.js";import"./useEffectiveDataKey-Qoctu4jF.js";import"./Cross-DZ9JMKaj.js";import"./Rectangle-BW5LQ27D.js";import"./util-Dxo8gN5i.js";import"./Sector-DTvGAGY8.js";const Ct={component:m,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(m,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},Et=["ToggleBetweenDataKeys"];var a,i,n;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(n=(i=e.parameters)==null?void 0:i.docs)==null?void 0:n.source}}};export{e as ToggleBetweenDataKeys,Et as __namedExportsOrder,Ct as default};

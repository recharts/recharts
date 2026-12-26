import{r as p,R as t}from"./iframe-DUD-uB4O.js";import{L as m}from"./LineChart-DEiyzYH2.js";import{R as s}from"./zIndexSlice-By1U0qNX.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-D06QvD92.js";import{X as d}from"./XAxis-QLDst6nG.js";import{Y as y}from"./YAxis-BuUd8vo8.js";import{L as u}from"./Legend-DGd32R1n.js";import{L as h}from"./Line-O2-Xr_om.js";import{T as g}from"./Tooltip-E938VUYZ.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-CiLq18nN.js";import"./resolveDefaultProps-CSszjBQZ.js";import"./get-DkFe6FfX.js";import"./axisSelectors-BpgwLVQE.js";import"./redux-toolkit.esm-DZ-s9V6q.js";import"./index-BMPecP8L.js";import"./index-CvG4uDLh.js";import"./polarAxisSelectors-DYJj_nYh.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CbeJenP9.js";import"./index-DuQ01_ZY.js";import"./renderedTicksSlice-BXKCsoSc.js";import"./index-B5EPGDhz.js";import"./fillDefinitions-ysmdhbhN.js";import"./CartesianChart-Byikr6fL.js";import"./chartDataContext-CEKGOiEV.js";import"./CategoricalChart-CGSd-NC4.js";import"./CartesianAxis-DySFUn8q.js";import"./tags-1ets24TJ.js";import"./Layer-CWfq21fP.js";import"./Text-Bfo8HTIY.js";import"./ZIndexLayer-BRpB44xV.js";import"./Label-BuVy4LTn.js";import"./types-D3_8juNB.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-iQXRs5sJ.js";import"./symbol-CccxRP7F.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./Curve-lJWL0DdD.js";import"./step-B05I229E.js";import"./useAnimationId-Cbyy9OHS.js";import"./dataEntryStyles-M1Tct6J-.js";import"./ActivePoints-BuiTfv2i.js";import"./Dot-D1oU2GcF.js";import"./activeStyles-B16YkE4u.js";import"./ErrorBarContext-CTlFw9iI.js";import"./SetGraphicalItem-CdLfU8aC.js";import"./useIsDotOffScreen-B-u5MpPb.js";import"./ActiveShapeUtils-DRoOc_bH.js";import"./useEffectiveDataKey-CHB_Z3PO.js";import"./Cross-CtWAxU9X.js";import"./Rectangle-BzpQH1gF.js";import"./util-Dxo8gN5i.js";import"./Sector-Dz2ijYAS.js";const Et={component:m,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(m,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},Lt=["ToggleBetweenDataKeys"];var a,i,n;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(n=(i=e.parameters)==null?void 0:i.docs)==null?void 0:n.source}}};export{e as ToggleBetweenDataKeys,Lt as __namedExportsOrder,Et as default};

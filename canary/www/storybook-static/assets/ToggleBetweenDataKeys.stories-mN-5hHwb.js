import{r as p,R as t}from"./iframe-Csn-K9_6.js";import{L as n}from"./LineChart-CGdQTAFU.js";import{R as s}from"./zIndexSlice-DJvDNEjw.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-CFYh2wfg.js";import{X as d}from"./XAxis-BQkIhLz_.js";import{Y as y}from"./YAxis-DWpHWlXJ.js";import{L as u}from"./Legend-DRfUDnuo.js";import{L as h}from"./Line-CtomJM8b.js";import{T as g}from"./Tooltip-DwZz-8gK.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-zIvkgIn-.js";import"./resolveDefaultProps-Dae3VA7E.js";import"./get-DkFe6FfX.js";import"./axisSelectors-CtVsR7p-.js";import"./redux-toolkit.esm-Bja46RsQ.js";import"./index-7fTf_6iC.js";import"./index-B83TkoGo.js";import"./viewport-Y7aZOmMz.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-9s0k_gSh.js";import"./index-9sB9T97Q.js";import"./renderedTicksSlice-z11cHlNs.js";import"./index-AjbDnUg_.js";import"./fillDefinitions-BWJbz9ua.js";import"./CartesianChart-DuRrafbW.js";import"./chartDataContext-zvFvQj3l.js";import"./CategoricalChart-CRbeDGOm.js";import"./getTicks-CtQvUR8m.js";import"./Text-COkWlUoF.js";import"./ZIndexLayer-81pA5aqX.js";import"./CartesianAxis-D-KUAxd3.js";import"./tags-1ets24TJ.js";import"./Layer-j6zdgyMk.js";import"./Label-D7Zeoa44.js";import"./types-6T21v-O7.js";import"./zoomAnimationRegistry-CQ5Ocw8x.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-CXL1UBa2.js";import"./symbol-3jeWlR2z.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./Curve-n0GeO2bB.js";import"./step-CMKZE1Z9.js";import"./useAnimationId-DDslpo8V.js";import"./dataEntryStyles-C6G9NFG6.js";import"./ActivePoints-BWAXs8J7.js";import"./Dot-DEugqNQ1.js";import"./activeStyles-BYyenTz7.js";import"./ErrorBarContext-Cko8x3Tw.js";import"./SetGraphicalItem-Dccv_BKq.js";import"./useIsDotOffScreen-DEacV7xJ.js";import"./ActiveShapeUtils-D7IrUEXg.js";import"./useEffectiveDataKey-U-2-XE7f.js";import"./Cross-CZHafF4M.js";import"./Rectangle-BJlwLFn9.js";import"./util-Dxo8gN5i.js";import"./Sector-BQ4M0vha.js";const wt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},xt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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

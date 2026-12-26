import{r as p,R as t}from"./iframe-b3c8XMiK.js";import{L as n}from"./LineChart-C55SlqQO.js";import{R as s}from"./zIndexSlice-DqdzlU5T.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-BzQx72Q_.js";import{X as d}from"./XAxis-Hr2Wlf_k.js";import{Y as y}from"./YAxis-BoBw0C8L.js";import{L as u}from"./Legend-D2TUE6PK.js";import{L as h}from"./Line-ooO-JtJy.js";import{T as g}from"./Tooltip-pWxB3XT3.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-Cf3noB5M.js";import"./resolveDefaultProps-DyuGKWBj.js";import"./get-DkFe6FfX.js";import"./axisSelectors-BRgO3YR_.js";import"./redux-toolkit.esm-BYJPbco8.js";import"./index-NGkegpS8.js";import"./index-CYp_lvou.js";import"./viewport-BqJNacLo.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-CyNuLLO6.js";import"./index-DvrCbR8Y.js";import"./renderedTicksSlice-BvBH3O9d.js";import"./index-Dsl9G0jq.js";import"./fillDefinitions-CZEHbT0u.js";import"./CartesianChart-4MvSQ8El.js";import"./chartDataContext-Cm78dVAo.js";import"./CategoricalChart-C22DGL23.js";import"./getTicks-DRkDubB9.js";import"./Text-DrakllfA.js";import"./ZIndexLayer-cIKW-WSg.js";import"./CartesianAxis-YBQaZJKr.js";import"./tags-1ets24TJ.js";import"./Layer-C3VZPYIO.js";import"./Label-3bc6Oc_9.js";import"./types-B3sod7lZ.js";import"./zoomAnimationRegistry-Jj4-I-0z.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-DeX7mcqx.js";import"./symbol-AoOBQK-S.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./Curve-BcRsX9aD.js";import"./step-De5UXAZU.js";import"./useAnimationId-DZEWFIWf.js";import"./dataEntryStyles-Cqo59t8y.js";import"./ActivePoints-DqpUZwx8.js";import"./Dot-CCDALo2-.js";import"./activeStyles-DOIDaLfL.js";import"./ErrorBarContext-WyeJqkv9.js";import"./SetGraphicalItem-B2HacDrs.js";import"./useIsDotOffScreen-D_ZC534y.js";import"./ActiveShapeUtils-DYTQSw2y.js";import"./useEffectiveDataKey-BPvE9sCH.js";import"./Cross-2xGpdQ1v.js";import"./Rectangle-BC9jsPZ2.js";import"./util-Dxo8gN5i.js";import"./Sector-A789gQFm.js";const wt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},xt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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

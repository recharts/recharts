import{r as p,R as t}from"./iframe-C1pyCcch.js";import{L as n}from"./LineChart-BpEYO__a.js";import{R as s}from"./zIndexSlice-C1Rae6p_.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-D9js935V.js";import{X as d}from"./XAxis-DbGKR5lJ.js";import{Y as y}from"./YAxis-VH3un6KO.js";import{L as u}from"./Legend-BoEXGDgE.js";import{L as h}from"./Line-CHDuXIua.js";import{T as g}from"./Tooltip-Bm1-NHnF.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-Db61tT9C.js";import"./resolveDefaultProps-B9BYL8n2.js";import"./get-cmkoey9f.js";import"./axisSelectors-DmJv5GRZ.js";import"./redux-toolkit.esm-DTYrOhyA.js";import"./index-DdM3JE5G.js";import"./index-6DTGJq-f.js";import"./polarAxisSelectors-CJHjZ6_1.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BgGxxXYf.js";import"./index-ewBaUhQx.js";import"./index-Dv59JsV_.js";import"./renderedTicksSlice-DSXOejuw.js";import"./index-mEALMvEY.js";import"./fillDefinitions-PVivm0Ye.js";import"./CartesianChart-D_dG8ovf.js";import"./chartDataContext-1Yfghd8A.js";import"./CategoricalChart-wnpAiOSE.js";import"./CartesianAxis-C6DwUoyV.js";import"./Layer-5cMTCIQJ.js";import"./Text-DjKep7uN.js";import"./ZIndexLayer-6aXinCzo.js";import"./Label-D3sKffMs.js";import"./types-DaZ4GUcu.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./Symbols-DRQa9dOI.js";import"./symbol-BqThsJOl.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-R27AfW-j.js";import"./uniqBy-BRNjVREl.js";import"./iteratee-CCe2yW3b.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-BPQzf5Li.js";import"./Curve-CONY8P7G.js";import"./step-DabfiJD7.js";import"./useZoomAwareAnimation-CSft-vj7.js";import"./dataEntryStyles-D53-tWl_.js";import"./ActivePoints-htw3t2Vk.js";import"./Dot-DUFuEupD.js";import"./activeStyles-cmFRM3YF.js";import"./useAnimationId-DVsXdOj1.js";import"./ErrorBarContext-DOVXvIf5.js";import"./SetGraphicalItem-Bg0pJjJC.js";import"./ActiveShapeUtils-CyGHN45S.js";import"./useEffectiveDataKey-D04ka6FV.js";import"./Cross-B1L628eA.js";import"./Rectangle-AxZLOgkJ.js";import"./util-Dxo8gN5i.js";import"./Sector-9t4dF78Z.js";const wt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},xt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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

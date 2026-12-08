import{r as p,R as t}from"./iframe-CN1AN5LN.js";import{L as n}from"./LineChart-CDSrQw8H.js";import{R as s}from"./zIndexSlice-u05u7zAi.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-DOfCewOT.js";import{X as d}from"./XAxis-Dzr83kff.js";import{Y as y}from"./YAxis-vCX8Ovof.js";import{L as u}from"./Legend-D2betWSw.js";import{L as h}from"./Line-CzEz9jru.js";import{T as g}from"./Tooltip-VO54Hrkc.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-caiRhx8t.js";import"./resolveDefaultProps-Ch6fsWyB.js";import"./get-cmkoey9f.js";import"./axisSelectors-DFZHyQN7.js";import"./redux-toolkit.esm-_krlryYS.js";import"./index-BFxi70_K.js";import"./index-ChjBmVAs.js";import"./polarAxisSelectors-COjKdOB9.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Bz2NuVzq.js";import"./index-Bsl33Ncu.js";import"./index-Bj72rJ_c.js";import"./renderedTicksSlice-DMvQ_UGh.js";import"./index-P2TJPk7Q.js";import"./fillDefinitions-DFshyZ7S.js";import"./CartesianChart-BObbz6e9.js";import"./chartDataContext-CpduDtRM.js";import"./CategoricalChart-DC0axVxv.js";import"./CartesianAxis-BQzs2wYB.js";import"./Layer-1pa3JOrD.js";import"./Text-Cd0WE1dY.js";import"./ZIndexLayer-XpVD8vUr.js";import"./Label-CC56Cfht.js";import"./types-BfiIc7IO.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-ej7CR3Yu.js";import"./symbol-Cd5H_P5H.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-BUFiq9-u.js";import"./uniqBy-BBVJFqFT.js";import"./iteratee-Oyo2IXsm.js";import"./isArguments-CNxgmk--.js";import"./getRadiusAndStrokeWidthFromDot-BdizvSjK.js";import"./Curve-Bh5SvVJ_.js";import"./step-i3WELPvP.js";import"./useZoomAwareAnimation-lyJfk_DZ.js";import"./dataEntryStyles-B8XGJmY0.js";import"./ActivePoints-wgwxYNpa.js";import"./Dot-LQhQZO0W.js";import"./activeStyles-BEuBhzNv.js";import"./useAnimationId-DxH4j14V.js";import"./ErrorBarContext-F95h76mJ.js";import"./SetGraphicalItem-DGfsJQNT.js";import"./ActiveShapeUtils-B6RjXd91.js";import"./useEffectiveDataKey-BFlRa3ST.js";import"./Cross-Bc7GYdSP.js";import"./Rectangle-D6Scz5M2.js";import"./util-Dxo8gN5i.js";import"./Sector-O7hSJXH6.js";const Lt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},wt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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

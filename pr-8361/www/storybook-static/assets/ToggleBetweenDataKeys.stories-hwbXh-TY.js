import{r as p,R as t}from"./iframe-DzctL-io.js";import{L as n}from"./LineChart-BVlrqVQN.js";import{R as s}from"./zIndexSlice-C_CcjPbz.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-Wqzl2_T6.js";import{X as d}from"./XAxis-CtmcOFYI.js";import{Y as y}from"./YAxis-BdsbTlN6.js";import{L as u}from"./Legend-Cx3kZmB-.js";import{L as h}from"./Line-C1awWJYe.js";import{T as g}from"./Tooltip-BUKoov9m.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-Bp7cqU54.js";import"./resolveDefaultProps-CQwXoPmg.js";import"./get-CjriyByo.js";import"./axisSelectors-Bv8VGyNb.js";import"./redux-toolkit.esm-Cm_VK35t.js";import"./index-BvpAkJXW.js";import"./index-BgCwlXEI.js";import"./polarAxisSelectors-khRYpj_3.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-foMpXXTb.js";import"./index-BSgjLP64.js";import"./index-KwPuOxaG.js";import"./renderedTicksSlice-B7uu4mDL.js";import"./index-BJL6DVaV.js";import"./fillDefinitions-SOwDLjci.js";import"./CartesianChart-DaGHullx.js";import"./chartDataContext-BgUXdIod.js";import"./CategoricalChart-iAiyPvwz.js";import"./CartesianAxis-CnodBHim.js";import"./Layer-BjkMlBdU.js";import"./Text-CLM2iP5Z.js";import"./ZIndexLayer-fXqm8S09.js";import"./Label-DBnD10yb.js";import"./types-BOyOGi4v.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./Symbols-C7ujwxi8.js";import"./symbol-OEsp9Yqa.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-mlR6MH0Y.js";import"./uniqBy-CC1KJNq9.js";import"./iteratee-D8FKdLVh.js";import"./isArguments-yB-y1yaH.js";import"./getRadiusAndStrokeWidthFromDot-BCXCgpnw.js";import"./Curve-D8f_ffJa.js";import"./step-Dy4dJX88.js";import"./dataEntryStyles-Dd-j8I0z.js";import"./ActivePoints-pohzBhX5.js";import"./Dot-5g872BAD.js";import"./activeStyles-Da3uI_4r.js";import"./useAnimationId-CT3wDPUa.js";import"./ErrorBarContext-FR7Zbupw.js";import"./SetGraphicalItem-CV8E1SeS.js";import"./ActiveShapeUtils-DNBdLUJk.js";import"./useEffectiveDataKey-B5IlNISf.js";import"./Cross-DP69W0UV.js";import"./Rectangle-n7MfmOib.js";import"./util-Dxo8gN5i.js";import"./Sector-iPd760K_.js";const Lt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},wt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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

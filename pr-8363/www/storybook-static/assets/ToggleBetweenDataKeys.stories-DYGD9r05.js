import{r as p,R as t}from"./iframe-CRrtfLb2.js";import{L as n}from"./LineChart-nx_3nwG7.js";import{R as s}from"./zIndexSlice-DTennfb0.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-2p0l8dr8.js";import{X as d}from"./XAxis-C2XqqMvF.js";import{Y as y}from"./YAxis-BuPeFTcG.js";import{L as u}from"./Legend-BYe7gS-9.js";import{L as h}from"./Line-DDjtoMhi.js";import{T as g}from"./Tooltip-x2kI0JaU.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-BkrK1w_b.js";import"./resolveDefaultProps-CZliy3Eh.js";import"./get-CjriyByo.js";import"./axisSelectors-BbN-aiTN.js";import"./redux-toolkit.esm-CBmRjKgy.js";import"./index-BWgMsIID.js";import"./index-B86t54Lb.js";import"./polarAxisSelectors-T7pm0ai7.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BJ9xiaff.js";import"./index-BXaRdbp6.js";import"./index-B2xiNQZx.js";import"./renderedTicksSlice-BI2r8plP.js";import"./index-CEtFUDdL.js";import"./fillDefinitions-B31WjzfM.js";import"./CartesianChart-Dr5R05_5.js";import"./chartDataContext-DBrzHQCk.js";import"./CategoricalChart-AheZGmKc.js";import"./CartesianAxis-BWyYVp5_.js";import"./Layer-DX22OSDY.js";import"./Text-B9Feafql.js";import"./ZIndexLayer-CzeZzYU2.js";import"./Label-D_JyEHev.js";import"./types-LHbqd5Q6.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./Symbols-D74qAl5E.js";import"./symbol-CJ0F7eu2.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-C0mbc2iN.js";import"./uniqBy-DEWK_Qep.js";import"./iteratee-ysgXis6-.js";import"./isArguments-yB-y1yaH.js";import"./getRadiusAndStrokeWidthFromDot-C1CdNQ9M.js";import"./Curve-CZ443dfh.js";import"./step-QK9Rgwb-.js";import"./dataEntryStyles-Dq-wLSxL.js";import"./ActivePoints-CCRJ746F.js";import"./Dot-Cg0HXY4S.js";import"./activeStyles-yGRqoWaX.js";import"./useAnimationId-sW8ssOqG.js";import"./ErrorBarContext-ye2If_3x.js";import"./SetGraphicalItem-DTO0B6c9.js";import"./ActiveShapeUtils-D6PZYCSO.js";import"./useEffectiveDataKey-CnDZGNm2.js";import"./Cross-CEOplaVK.js";import"./Rectangle-CfZiWsmZ.js";import"./util-Dxo8gN5i.js";import"./Sector-fLzV7hI9.js";const Lt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},wt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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

import{r as p,R as t}from"./iframe-1EwxExYG.js";import{L as m}from"./LineChart-DGv2swlk.js";import{R as s}from"./zIndexSlice-CfzkqTYc.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-DUXhLu8w.js";import{X as d}from"./XAxis-Cqv4d4Rf.js";import{Y as y}from"./YAxis-BkejXiMU.js";import{L as u}from"./Legend-D-3UQ1qh.js";import{L as h}from"./Line-CmRiJi3e.js";import{T as g}from"./Tooltip-CVGGcQWH.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-BS79IF9X.js";import"./resolveDefaultProps-BOx579pB.js";import"./get-DkFe6FfX.js";import"./axisSelectors-DPmkpgGI.js";import"./redux-toolkit.esm-BySMXMQF.js";import"./index-DyQgmsap.js";import"./index-Dw5vzQ6z.js";import"./polarAxisSelectors-DKlZp7oG.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-VXkJxkjw.js";import"./index-DgKx2zG7.js";import"./renderedTicksSlice-BTJxt3TW.js";import"./index-0Xawwcy8.js";import"./fillDefinitions-BCF3ieOA.js";import"./CartesianChart-Cqfi4l_c.js";import"./chartDataContext-Sh0f6IqM.js";import"./CategoricalChart-BRvAT8vI.js";import"./CartesianAxis-Ds_zISH2.js";import"./tags-1ets24TJ.js";import"./Layer-9ucCtfHL.js";import"./Text-Ci-cAyO3.js";import"./ZIndexLayer-DV9YueHF.js";import"./Label-BtYmWQnM.js";import"./types-BMC1dAen.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-C5UV3tUC.js";import"./symbol-DHgLlUwe.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./getRadiusAndStrokeWidthFromDot-CEyj8xLD.js";import"./Curve-BbF6wkwd.js";import"./step-Cdmg9hPe.js";import"./useAnimationId-XILBT6Lg.js";import"./dataEntryStyles-DqyURduo.js";import"./ActivePoints-LF9a9klp.js";import"./Dot-9eF74Pbe.js";import"./activeStyles-Bph5Pxuv.js";import"./ErrorBarContext-CkqfaLF4.js";import"./SetGraphicalItem-xYY_mKWZ.js";import"./ActiveShapeUtils-zgPHoMVM.js";import"./useEffectiveDataKey-DjYU1aKU.js";import"./Cross-Cdscg2lg.js";import"./Rectangle-BmlDbfZP.js";import"./util-Dxo8gN5i.js";import"./Sector-BcTx5DlB.js";const Ct={component:m,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(m,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},Et=["ToggleBetweenDataKeys"];var a,i,n;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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

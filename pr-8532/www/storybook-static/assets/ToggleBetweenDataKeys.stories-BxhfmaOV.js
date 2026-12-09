import{r as p,R as t}from"./iframe-BvGHkup2.js";import{L as m}from"./LineChart-ferlLAV7.js";import{R as s}from"./zIndexSlice-BINtkx3K.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-NOpfisLp.js";import{X as d}from"./XAxis-BKw4eDhf.js";import{Y as y}from"./YAxis-CxhotR8h.js";import{L as u}from"./Legend-DOtKB8nJ.js";import{L as h}from"./Line-BcSoSsMX.js";import{T as g}from"./Tooltip-DOsretaH.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-BGXi_px_.js";import"./resolveDefaultProps-BZ4U9fE9.js";import"./get-DleaNqK5.js";import"./axisSelectors-BJT7H4_l.js";import"./redux-toolkit.esm-CBK8kW52.js";import"./index-C0nwlgRz.js";import"./index-C8F4uwsw.js";import"./polarAxisSelectors-BhwwkUxx.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DieDnYAF.js";import"./index-CNz-YkFC.js";import"./renderedTicksSlice-B_FuVosc.js";import"./index-B4baU4AU.js";import"./fillDefinitions-C3Faix98.js";import"./CartesianChart-eNtA-rs3.js";import"./chartDataContext-d6N_KQt-.js";import"./CategoricalChart-DSb1brjI.js";import"./CartesianAxis-CK2s0UM9.js";import"./Layer-CJy1a1aZ.js";import"./Text-BZdRNPF_.js";import"./ZIndexLayer-4HYabSFe.js";import"./Label-9aD-kQ5V.js";import"./types-BceUJtiK.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./tags-DEgQpUev.js";import"./Symbols-lF5ALsrd.js";import"./symbol-DdpJzpT-.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./getRadiusAndStrokeWidthFromDot-DJcUhQXU.js";import"./Curve-DhVnuCuX.js";import"./step-CAqkzHCw.js";import"./useAnimationId-0S5hWBb2.js";import"./dataEntryStyles-BUAx3jRf.js";import"./ActivePoints-CzMksm69.js";import"./Dot-DqJo5T8_.js";import"./activeStyles-BrxISjQj.js";import"./ErrorBarContext-D1YywajL.js";import"./SetGraphicalItem-B4pxlTWY.js";import"./ActiveShapeUtils-CZ0umqyj.js";import"./useEffectiveDataKey-JZPsWZop.js";import"./Cross-Dzk4vYgF.js";import"./Rectangle-OqJUGBP-.js";import"./util-Dxo8gN5i.js";import"./Sector-DQH_t6Ig.js";const Ct={component:m,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(m,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},Et=["ToggleBetweenDataKeys"];var a,i,n;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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

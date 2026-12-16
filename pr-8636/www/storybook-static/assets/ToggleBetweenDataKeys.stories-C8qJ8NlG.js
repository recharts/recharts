import{r as p,R as t}from"./iframe-Dsf4R1hi.js";import{L as m}from"./LineChart-BL_vAZSm.js";import{R as s}from"./zIndexSlice-a35ZYKWU.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-RuLa3I4y.js";import{X as d}from"./XAxis-GFcVOwYA.js";import{Y as y}from"./YAxis-D8Vg1jik.js";import{L as u}from"./Legend-DQqc6bhm.js";import{L as h}from"./Line-aLy8xqDJ.js";import{T as g}from"./Tooltip-BhRmCmEe.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-BSmF3N5n.js";import"./resolveDefaultProps-DKxul8E3.js";import"./get-DkFe6FfX.js";import"./axisSelectors-B4NF4FwL.js";import"./redux-toolkit.esm-Bfwdv_rZ.js";import"./index-CWOGwVQG.js";import"./index-BggrnqOE.js";import"./polarAxisSelectors-Cy2HG1QH.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-Bn0oCcIa.js";import"./index-JMu7Zzfv.js";import"./renderedTicksSlice-DsCXVOHZ.js";import"./index-DZg2zgug.js";import"./fillDefinitions-DxhV3RLp.js";import"./CartesianChart-DxAKwzeh.js";import"./chartDataContext-DS6bVlIy.js";import"./CategoricalChart-JhkThlb4.js";import"./CartesianAxis-WlR_Etmx.js";import"./tags-1ets24TJ.js";import"./Layer-Dn7bSIgO.js";import"./Text-svp2UwyZ.js";import"./ZIndexLayer-CWFzxXlQ.js";import"./Label-C__drpTz.js";import"./types-strryqAR.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-9U-snZh5.js";import"./symbol-DVIr4Ff8.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./getMaxDotSize-DDTu7hRd.js";import"./dataEntryStyles-5361uwQc.js";import"./Curve-BLFEmlu-.js";import"./step-mbvGwLwX.js";import"./useAnimationId-cXl8wPCF.js";import"./ActivePoints-Ce9oseyZ.js";import"./Dot-VAyyb7EV.js";import"./activeStyles-CZGcldC2.js";import"./ErrorBarContext-DRldiGGC.js";import"./SetGraphicalItem-C32F-IcU.js";import"./ActiveShapeUtils-BliNFkgc.js";import"./useEffectiveDataKey-BUYvxRNY.js";import"./Cross-DwTxnmwH.js";import"./Rectangle-D9GWBJpK.js";import"./util-Dxo8gN5i.js";import"./Sector-rGX9CXj5.js";const Ct={component:m,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(m,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},Et=["ToggleBetweenDataKeys"];var a,i,n;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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

import{r as p,R as t}from"./iframe-Dzf52GVN.js";import{L as m}from"./LineChart-DCGkYIKR.js";import{R as s}from"./zIndexSlice-lLuRlu91.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-WFV-x3ot.js";import{X as d}from"./XAxis-DpOss62N.js";import{Y as y}from"./YAxis-CpU6HTYY.js";import{L as u}from"./Legend-BzNB1iWE.js";import{L as h}from"./Line-DM-6az9Z.js";import{T as g}from"./Tooltip-C82P9BJQ.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-DRPKwCAa.js";import"./resolveDefaultProps-Cq8M0Ffl.js";import"./get-DkFe6FfX.js";import"./axisSelectors-DLniweCX.js";import"./redux-toolkit.esm-EDx42SXt.js";import"./index-CE_sjjsF.js";import"./index-CxnY4Zdg.js";import"./polarAxisSelectors-CEdLnJR3.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DYQLgf80.js";import"./index-C8-afU5-.js";import"./renderedTicksSlice-CUXYRhsW.js";import"./index-CQ5oJLq8.js";import"./fillDefinitions-BNV8DS9A.js";import"./CartesianChart-DgrawDI0.js";import"./chartDataContext-BEBH-4v1.js";import"./CategoricalChart-UmFJkTst.js";import"./CartesianAxis-BBYLvXYz.js";import"./tags-1ets24TJ.js";import"./Layer-ZlAxxRLA.js";import"./Text-BnjCLxAy.js";import"./ZIndexLayer-DvUVfLYb.js";import"./Label-BpYgSszX.js";import"./types-BWBClRGB.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-DCbi5xyg.js";import"./symbol-By3DRZVP.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./Curve-DEbTOiio.js";import"./step-L-8ARYbS.js";import"./useAnimationId-27axDCfs.js";import"./dataEntryStyles-4qKKZxrR.js";import"./ActivePoints-Dil6A8K0.js";import"./Dot-CAlP-FoQ.js";import"./activeStyles-B8t27We2.js";import"./ErrorBarContext-DTLLBGCA.js";import"./SetGraphicalItem-BdLFw4GC.js";import"./useIsDotOffScreen-rR4CbD0b.js";import"./ActiveShapeUtils-BZcDmbQ7.js";import"./useEffectiveDataKey-DcRq34iR.js";import"./Cross-DZRc7OO6.js";import"./Rectangle-D2nbLjWx.js";import"./util-Dxo8gN5i.js";import"./Sector-DMRzNTml.js";const Et={component:m,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(m,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},Lt=["ToggleBetweenDataKeys"];var a,i,n;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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

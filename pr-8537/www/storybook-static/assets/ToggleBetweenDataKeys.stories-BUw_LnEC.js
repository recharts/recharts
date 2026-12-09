import{r as p,R as t}from"./iframe-yFxndowK.js";import{L as m}from"./LineChart-B43kTPgu.js";import{R as s}from"./zIndexSlice-BBIWN-GI.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-CIAT-lMj.js";import{X as d}from"./XAxis-Bu-3v3cL.js";import{Y as y}from"./YAxis-CT_KQe7-.js";import{L as u}from"./Legend-CaL8ONmQ.js";import{L as h}from"./Line-PS1UeKrJ.js";import{T as g}from"./Tooltip-D2Pc9DXl.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-COlhSi04.js";import"./resolveDefaultProps-W3OMmxod.js";import"./get-DleaNqK5.js";import"./axisSelectors-4hDmUW9A.js";import"./redux-toolkit.esm-B7HtNu47.js";import"./index-DAPunmsO.js";import"./index-BLFldjyt.js";import"./polarAxisSelectors-DmfQnUKM.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DwKCI3nQ.js";import"./index-tBYA-U_2.js";import"./renderedTicksSlice-Cmb2WjEW.js";import"./index-2JF6q8ml.js";import"./fillDefinitions-Bu72MxTp.js";import"./CartesianChart-40N3rhwO.js";import"./chartDataContext-C0IICFYt.js";import"./CategoricalChart-Ba_3mGtM.js";import"./CartesianAxis-C4loAsQ6.js";import"./Layer-IjQ2Gg7z.js";import"./Text-CoXyO2pF.js";import"./ZIndexLayer-DLVFilzh.js";import"./Label-uHM-iDtn.js";import"./types-DfM4SGLD.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./tags-DEgQpUev.js";import"./Symbols-D4tQZZo2.js";import"./symbol-Bl_0yEbX.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./getRadiusAndStrokeWidthFromDot-Bs8RKCAO.js";import"./Curve-gd6n7raO.js";import"./step-D7nps890.js";import"./useAnimationId-CdBniuIs.js";import"./dataEntryStyles-BnmJifg4.js";import"./ActivePoints-Dchhf8TC.js";import"./Dot-8xECrmlG.js";import"./activeStyles-DWrYPpWR.js";import"./ErrorBarContext-CqT2yI1P.js";import"./SetGraphicalItem-CzbkjPEY.js";import"./ActiveShapeUtils-Dc8EXbfO.js";import"./useEffectiveDataKey-D0X-dGIu.js";import"./Cross-BHuB1WfH.js";import"./Rectangle-DbkJfeWK.js";import"./util-Dxo8gN5i.js";import"./Sector-ChLENB-U.js";const Ct={component:m,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(m,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},Et=["ToggleBetweenDataKeys"];var a,i,n;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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

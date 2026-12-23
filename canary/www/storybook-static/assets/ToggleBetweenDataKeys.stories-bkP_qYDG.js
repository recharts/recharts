import{r as p,R as t}from"./iframe-LefvSoNK.js";import{L as m}from"./LineChart-C8HFa0qQ.js";import{R as s}from"./zIndexSlice-C_nK-t-C.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-ChqZRtpu.js";import{X as d}from"./XAxis-BGv9sX39.js";import{Y as y}from"./YAxis-An5689he.js";import{L as u}from"./Legend-rDm6mZtb.js";import{L as h}from"./Line-B0Z53wbe.js";import{T as g}from"./Tooltip-BObCk_AD.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-CevNS88N.js";import"./resolveDefaultProps-CO2rA0Bu.js";import"./get-DkFe6FfX.js";import"./axisSelectors-vQPYgHzB.js";import"./redux-toolkit.esm-KZUeoIG1.js";import"./index-DCkvlVgU.js";import"./index-do7iuxFW.js";import"./polarAxisSelectors-DVImMmtM.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CsH8D5PT.js";import"./index-B6XZGW2C.js";import"./renderedTicksSlice-Dyv2GNu5.js";import"./index-DuKIsmWz.js";import"./fillDefinitions-CuZEFoTO.js";import"./CartesianChart-DQq12C2v.js";import"./chartDataContext-DuOm4-xz.js";import"./CategoricalChart-BG0d4-ob.js";import"./CartesianAxis-B9dX2m2I.js";import"./tags-1ets24TJ.js";import"./Layer-DDBMmhLz.js";import"./Text-D34iMlhp.js";import"./ZIndexLayer-Cy8qgqE6.js";import"./Label-D-zbDj6P.js";import"./types-BFpcLIL8.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-idX9kwTQ.js";import"./symbol-BMwC5gHz.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./useIsDotOffScreen-JLUSIHcy.js";import"./dataEntryStyles-C-Mh4Ty5.js";import"./Curve-Dm0zhW14.js";import"./step-DkfNORXU.js";import"./useAnimationId-B6I_vXTZ.js";import"./ActivePoints-FLTZ4FzJ.js";import"./Dot-Cwpfs0Z5.js";import"./activeStyles-Dnwcirbi.js";import"./ErrorBarContext-CVtOHtty.js";import"./SetGraphicalItem-2drze97E.js";import"./ActiveShapeUtils-7gVRKNFL.js";import"./useEffectiveDataKey-DO6sx1G0.js";import"./Cross-DTJ6-2Mh.js";import"./Rectangle-CcmkGtge.js";import"./util-Dxo8gN5i.js";import"./Sector-BIie8p5N.js";const Ct={component:m,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(m,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},Et=["ToggleBetweenDataKeys"];var a,i,n;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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

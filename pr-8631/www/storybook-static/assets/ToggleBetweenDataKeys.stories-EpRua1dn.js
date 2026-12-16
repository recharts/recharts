import{r as p,R as t}from"./iframe-BYkl-q3t.js";import{L as m}from"./LineChart-BbuTIxae.js";import{R as s}from"./zIndexSlice-CIRIW5jI.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-Dtk2Zh8M.js";import{X as d}from"./XAxis-C_NH6w_w.js";import{Y as y}from"./YAxis-an66cUXK.js";import{L as u}from"./Legend-V63yi3FW.js";import{L as h}from"./Line-ByMwA8av.js";import{T as g}from"./Tooltip-DTsGAlvv.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-YI2uttr9.js";import"./resolveDefaultProps-B-sHwmlK.js";import"./get-DkFe6FfX.js";import"./axisSelectors-W_ykSXZ_.js";import"./redux-toolkit.esm-pYAGJl3D.js";import"./index-DNA7qG4O.js";import"./index-DrIs3gtX.js";import"./polarAxisSelectors-DvyO_1Ms.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CmZ3MaYV.js";import"./index-D4bmVYCT.js";import"./renderedTicksSlice-C5cSAYBt.js";import"./index-DEGRAyTS.js";import"./fillDefinitions-BdwYBwdo.js";import"./CartesianChart-BiA0h5_n.js";import"./chartDataContext-BpgeUgn8.js";import"./CategoricalChart-CWirh4rq.js";import"./CartesianAxis-C19pPBF3.js";import"./tags-1ets24TJ.js";import"./Layer-GMws9D_8.js";import"./Text-3IHzhwaL.js";import"./ZIndexLayer-CDP4nt0A.js";import"./Label-C1CRqp6E.js";import"./types-D2jXLj7X.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-B7riXMoP.js";import"./symbol-CU_jl2Fv.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./getRadiusAndStrokeWidthFromDot-CQqt064w.js";import"./Curve-DfCBHKH1.js";import"./step-Do7EAYmO.js";import"./useAnimationId-BC7UY558.js";import"./dataEntryStyles-CBO4PeiP.js";import"./ActivePoints-DdQ2GoOi.js";import"./Dot-C1eFxEVJ.js";import"./activeStyles-CqK77Q75.js";import"./ErrorBarContext-DrV2MS2R.js";import"./SetGraphicalItem-cIWILo4T.js";import"./ActiveShapeUtils-Cq92URph.js";import"./useEffectiveDataKey-Dzc8yERK.js";import"./Cross-3uvs4dBB.js";import"./Rectangle-CESnJlc8.js";import"./util-Dxo8gN5i.js";import"./Sector-DvqpmhFk.js";const Ct={component:m,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(m,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},Et=["ToggleBetweenDataKeys"];var a,i,n;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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

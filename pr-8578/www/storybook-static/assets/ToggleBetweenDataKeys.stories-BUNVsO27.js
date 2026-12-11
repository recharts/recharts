import{r as p,R as t}from"./iframe-BEGKlIO_.js";import{L as m}from"./LineChart-CfCg9dIr.js";import{R as s}from"./zIndexSlice-BRs4IkVV.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-Bro2U6qt.js";import{X as d}from"./XAxis-CVyMCMXl.js";import{Y as y}from"./YAxis-B0DSs-ud.js";import{L as u}from"./Legend-sGWkPihJ.js";import{L as h}from"./Line-joCT26ZG.js";import{T as g}from"./Tooltip-DoPFa_qB.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-DNGuAdaw.js";import"./resolveDefaultProps-BTGYkn_n.js";import"./get-DkFe6FfX.js";import"./axisSelectors-UFlVK4DI.js";import"./redux-toolkit.esm-BEjcD3TO.js";import"./index-DIs7JlZ2.js";import"./index-BvSpe8L0.js";import"./polarAxisSelectors-4kSV1V4i.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CSIGRzoE.js";import"./index-PTKrsdJs.js";import"./renderedTicksSlice-B8oYNoSc.js";import"./index-BUOJrhUK.js";import"./fillDefinitions-QaWzbXi4.js";import"./CartesianChart-zpjTkQpD.js";import"./chartDataContext-VsPL56Y4.js";import"./CategoricalChart-BjlcrSl1.js";import"./CartesianAxis-B7GHxSD3.js";import"./tags-1ets24TJ.js";import"./Layer-ChirSrg-.js";import"./Text-MDDhyRnD.js";import"./ZIndexLayer-CRbkn2pL.js";import"./Label-DFw6j8cP.js";import"./types-BWgV5Wry.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-AzPmKz60.js";import"./symbol-CXx8TY5v.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./getRadiusAndStrokeWidthFromDot-DDUTU6hT.js";import"./Curve-CmCi8Ywo.js";import"./step-Cmiw8wbz.js";import"./useAnimationId-SA_uEYq1.js";import"./dataEntryStyles-BMvQ898V.js";import"./ActivePoints-Dh9wk6Ln.js";import"./Dot-BCZGfuJW.js";import"./activeStyles-Dn5-kupk.js";import"./ErrorBarContext-j_jS2hQr.js";import"./SetGraphicalItem-DJYrFsP4.js";import"./ActiveShapeUtils-DfJwJ4E3.js";import"./useEffectiveDataKey-B0joIjHg.js";import"./Cross-07Lw4SAG.js";import"./Rectangle-B02pouTK.js";import"./util-Dxo8gN5i.js";import"./Sector-XbDObNHc.js";const Ct={component:m,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(m,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},Et=["ToggleBetweenDataKeys"];var a,i,n;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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

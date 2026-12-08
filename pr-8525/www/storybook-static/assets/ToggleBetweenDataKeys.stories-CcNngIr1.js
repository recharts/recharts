import{r as p,R as t}from"./iframe-OnGNXNpF.js";import{L as m}from"./LineChart-KRvSffxe.js";import{R as s}from"./zIndexSlice-upk2XjN2.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-D9LlUyBw.js";import{X as d}from"./XAxis-D0cP5PBB.js";import{Y as y}from"./YAxis-nEAsQ4J5.js";import{L as u}from"./Legend-BaT3dS5U.js";import{L as h}from"./Line-BkcXdsKF.js";import{T as g}from"./Tooltip-C6ZI6H2A.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-cLd8lRxO.js";import"./resolveDefaultProps-C6oxPH7I.js";import"./get-DleaNqK5.js";import"./axisSelectors-kWmzHYbs.js";import"./redux-toolkit.esm-CDKLcMHP.js";import"./index-anwWy69S.js";import"./index-BMkiwq5D.js";import"./polarAxisSelectors-ph5HESAC.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DW2Q9qIV.js";import"./index-C6_4ZuJ6.js";import"./renderedTicksSlice-ge2BRVMi.js";import"./index-Fiqb7I2J.js";import"./fillDefinitions-BSxqa574.js";import"./CartesianChart-C_l9rPsS.js";import"./chartDataContext-BcUK3_6S.js";import"./CategoricalChart-Dz02l8m5.js";import"./CartesianAxis-BKYWkhUB.js";import"./Layer-DvPOx4bo.js";import"./Text-CewVZyi-.js";import"./ZIndexLayer-D6pSLaUT.js";import"./Label-CSU88JvP.js";import"./types-C11mSzgp.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./tags-DEgQpUev.js";import"./Symbols-Bzuwa3nx.js";import"./symbol-CKJBqgZX.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./getRadiusAndStrokeWidthFromDot-CPSeyolq.js";import"./Curve-DANsOCH3.js";import"./step-DlOFspkC.js";import"./useAnimationId-DyVGMYGA.js";import"./dataEntryStyles-Cb4Vch6c.js";import"./ActivePoints-Cwkr6pD6.js";import"./Dot-DbpkupcO.js";import"./activeStyles-CvUjdjx4.js";import"./ErrorBarContext-D1Cyx5De.js";import"./SetGraphicalItem-DklTBJsI.js";import"./ActiveShapeUtils-bnqNfNJQ.js";import"./useEffectiveDataKey-CBAo8wpW.js";import"./Cross-DIL2ivGg.js";import"./Rectangle-CF7WMIgy.js";import"./util-Dxo8gN5i.js";import"./Sector-jTulo7BE.js";const Ct={component:m,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(m,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},Et=["ToggleBetweenDataKeys"];var a,i,n;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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

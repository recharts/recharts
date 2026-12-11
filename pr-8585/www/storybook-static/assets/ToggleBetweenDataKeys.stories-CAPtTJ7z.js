import{r as p,R as t}from"./iframe-Dyt_QbkA.js";import{L as m}from"./LineChart-Ca_tcBzC.js";import{R as s}from"./zIndexSlice-DNxkzd79.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-S_FCnN6O.js";import{X as d}from"./XAxis-Dj9VPzsX.js";import{Y as y}from"./YAxis-BYtD6eSc.js";import{L as u}from"./Legend-CGSe-RUc.js";import{L as h}from"./Line-BqheZBoF.js";import{T as g}from"./Tooltip-BViIZuvd.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-40v_iH86.js";import"./resolveDefaultProps-DEUFXFpP.js";import"./get-DkFe6FfX.js";import"./axisSelectors-sKzdmKaU.js";import"./redux-toolkit.esm-DDiQhSLi.js";import"./index-DDeEtdT1.js";import"./index-BVxPVNDb.js";import"./polarAxisSelectors-BBUS-fCO.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DrYbbaru.js";import"./index-CGMCBYBl.js";import"./renderedTicksSlice-bnzsxvbl.js";import"./index-CV3VEnRW.js";import"./fillDefinitions-DvXcEfYo.js";import"./CartesianChart-C1va3cOc.js";import"./chartDataContext-c59IpMHB.js";import"./CategoricalChart-oVW5zCI5.js";import"./CartesianAxis-B5Q1DENx.js";import"./tags-1ets24TJ.js";import"./Layer-B4EOol-W.js";import"./Text-kSJ17DqL.js";import"./ZIndexLayer-Buy5B2c2.js";import"./Label-CJ4GZIlc.js";import"./types-DbFCsF4M.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-BYYTdVJT.js";import"./symbol-f7WYSxOv.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./getRadiusAndStrokeWidthFromDot-BGRA7K3y.js";import"./Curve-BSqB1_PG.js";import"./step-D-wSg3ld.js";import"./useAnimationId-Bf4fdX0M.js";import"./dataEntryStyles-CHYNEsgq.js";import"./ActivePoints-DhVxQilR.js";import"./Dot-CWMLEmFl.js";import"./activeStyles-DfIK1zsw.js";import"./ErrorBarContext-CBg5taTe.js";import"./SetGraphicalItem-D9IzQ4no.js";import"./ActiveShapeUtils-BD-XIS_J.js";import"./useEffectiveDataKey-BBsNh3E2.js";import"./Cross-jvkZtLu-.js";import"./Rectangle-BlcbLKzA.js";import"./util-Dxo8gN5i.js";import"./Sector-C1r6xNYo.js";const Ct={component:m,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(m,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},Et=["ToggleBetweenDataKeys"];var a,i,n;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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

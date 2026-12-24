import{r as p,R as t}from"./iframe-D_UA44Z2.js";import{L as m}from"./LineChart-C5RHndtc.js";import{R as s}from"./zIndexSlice-DoSFAE0d.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-BDsAiMb4.js";import{X as d}from"./XAxis-Dg8S25q3.js";import{Y as y}from"./YAxis-DjjW8s4k.js";import{L as u}from"./Legend-Bkk0xpJe.js";import{L as h}from"./Line-DcgfGDtZ.js";import{T as g}from"./Tooltip-BY54YZMe.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-Bja_bOSm.js";import"./resolveDefaultProps-CLhmCv1Y.js";import"./get-DkFe6FfX.js";import"./axisSelectors-DTNVJueF.js";import"./redux-toolkit.esm-CeCSWYzl.js";import"./index-ByT82Mrl.js";import"./index-D2ehUiTp.js";import"./polarAxisSelectors-1RieWhVB.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-Cl87krNN.js";import"./index-DeXrKu_J.js";import"./renderedTicksSlice-C-uSUFlz.js";import"./index-xE9BX1bT.js";import"./fillDefinitions-ByJMsADx.js";import"./CartesianChart-xK7sWv1b.js";import"./chartDataContext-CaS1VbVn.js";import"./CategoricalChart-CAioWxUE.js";import"./CartesianAxis-DNUlN8Sy.js";import"./tags-1ets24TJ.js";import"./Layer-Djbc_qRc.js";import"./Text-Boim-d--.js";import"./ZIndexLayer-Cs0U52je.js";import"./Label-CTVwOPyt.js";import"./types-B_1pufCo.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-DZdOPuyF.js";import"./symbol-BNUGaA7i.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./useIsDotOffScreen-ByRS6iVD.js";import"./dataEntryStyles-Bzb-q3SF.js";import"./Curve-BouWf1xl.js";import"./step-BjHa7gCY.js";import"./useAnimationId-BfpDi-C-.js";import"./ActivePoints-f_qYNmqD.js";import"./Dot-EdsNWkAG.js";import"./activeStyles-CrB5oCJ3.js";import"./ErrorBarContext-BZaYP9w4.js";import"./SetGraphicalItem-BgiTUnlM.js";import"./ActiveShapeUtils-irXaKbqx.js";import"./useEffectiveDataKey-CsbQoN04.js";import"./Cross-2idRI0yV.js";import"./Rectangle-C9UMlO9M.js";import"./util-Dxo8gN5i.js";import"./Sector-COk4plk2.js";const Ct={component:m,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(m,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},Et=["ToggleBetweenDataKeys"];var a,i,n;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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

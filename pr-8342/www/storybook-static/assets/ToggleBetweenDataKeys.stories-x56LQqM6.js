import{r as p,R as t}from"./iframe-DhOEC_qw.js";import{L as n}from"./LineChart-Do-dlS5G.js";import{R as s}from"./zIndexSlice-CzLE3Qe9.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-CLo8PC-z.js";import{X as d}from"./XAxis-e45pm8q8.js";import{Y as y}from"./YAxis-CEXuafCj.js";import{L as u}from"./Legend-Cc_mCDkm.js";import{L as h}from"./Line-BPdP_dgq.js";import{T as g}from"./Tooltip-BVAVkie2.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-B-GT3Kv8.js";import"./resolveDefaultProps-h0ODYirK.js";import"./get-CjriyByo.js";import"./axisSelectors-qpFC53ZA.js";import"./redux-toolkit.esm-LSuXxbIj.js";import"./index-Cv71of_I.js";import"./index-BCqwfwVx.js";import"./polarAxisSelectors-58FKv77D.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-CHenngTY.js";import"./index-COKKf_k6.js";import"./index-CO4jyV9L.js";import"./renderedTicksSlice-CkhHIjKk.js";import"./index-DCT0vr9A.js";import"./fillDefinitions-BHHe33OW.js";import"./CartesianChart-Du4vGCFw.js";import"./chartDataContext-BhOs5_ne.js";import"./CategoricalChart-CWTi5mmU.js";import"./CartesianAxis-CoA1MVqP.js";import"./Layer-Djz-EMaP.js";import"./Text-Cq1QuCI3.js";import"./ZIndexLayer-DOI9JIsU.js";import"./Label-DEWlbn3W.js";import"./types-C0kFfdZ0.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./Symbols-Bu6LC_GK.js";import"./symbol-CtdI88sD.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-JKRcb9rE.js";import"./uniqBy-Ci_Ahz_1.js";import"./iteratee-Bs7Kuy13.js";import"./isArguments-yB-y1yaH.js";import"./getRadiusAndStrokeWidthFromDot-IYzHeFXX.js";import"./Curve-B4gKL_D4.js";import"./step-6-ZrsYxx.js";import"./dataEntryStyles-DIQT1m5g.js";import"./ActivePoints-DOb95ZiL.js";import"./Dot-Yt0gEtzo.js";import"./activeStyles-Knw5fXj9.js";import"./useAnimationId-By9WiNax.js";import"./ErrorBarContext-DDsKaIJs.js";import"./SetGraphicalItem-D4wuaFcB.js";import"./ActiveShapeUtils-D0OeAS02.js";import"./useEffectiveDataKey-DK5-xzcN.js";import"./Cross-CexCnohK.js";import"./Rectangle-Clo7Fwz_.js";import"./util-Dxo8gN5i.js";import"./Sector-C3Y-Kmgv.js";const Lt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},wt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(m=(i=e.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};export{e as ToggleBetweenDataKeys,wt as __namedExportsOrder,Lt as default};

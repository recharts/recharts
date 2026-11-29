import{r as p,R as t}from"./iframe-BFYJs7_m.js";import{L as n}from"./LineChart-BsnAQZBO.js";import{R as s}from"./zIndexSlice-CmpLA5XD.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-DYgvxAQ9.js";import{X as d}from"./XAxis-CCnRfWgP.js";import{Y as y}from"./YAxis-BrEcTmCW.js";import{L as u}from"./Legend-BFowlZ9M.js";import{L as h}from"./Line-CwLSqenL.js";import{T as g}from"./Tooltip-Bf52ajKP.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-R6Nsloj4.js";import"./resolveDefaultProps-DDQ-H3t_.js";import"./get-CjriyByo.js";import"./axisSelectors-CJT5Kt-p.js";import"./redux-toolkit.esm-Cz48utl5.js";import"./index-CDrwZtNP.js";import"./index-ClzpYuwm.js";import"./polarAxisSelectors-mhK5QntG.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-s0n6BGcV.js";import"./index-Df-UvbfW.js";import"./index-CmkCJwKJ.js";import"./renderedTicksSlice-CGWrR1OZ.js";import"./index-ByEVpRNE.js";import"./fillDefinitions-BjEpJ2cR.js";import"./CartesianChart-DAhSPgbw.js";import"./chartDataContext-oWU6GDvP.js";import"./CategoricalChart-BYR3S7U4.js";import"./CartesianAxis-C7gYA77s.js";import"./Layer-huD2PsLK.js";import"./Text-V9kfNSxU.js";import"./ZIndexLayer-CkdCCA1g.js";import"./Label-BjXA11F8.js";import"./types-DFkTuOES.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./Symbols-ASSD5zA5.js";import"./symbol-CvPmmeSJ.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-DUOrqE_I.js";import"./uniqBy-D59cO64u.js";import"./iteratee-g0z7AesN.js";import"./isArguments-yB-y1yaH.js";import"./getRadiusAndStrokeWidthFromDot-VsZPJFDL.js";import"./Curve-BcvmLWNI.js";import"./step-DwbBRlZK.js";import"./dataEntryStyles-C_Xb_LhH.js";import"./ActivePoints-DRm8ajfA.js";import"./Dot-BJzMEB-4.js";import"./activeStyles-Db50eKfR.js";import"./useAnimationId-ClqpbCbW.js";import"./ErrorBarContext-DS5dH7Ug.js";import"./SetGraphicalItem-BAeOOAN7.js";import"./ActiveShapeUtils-BY3HalOU.js";import"./useEffectiveDataKey-rNzBPVVN.js";import"./Cross-DMUV9oRG.js";import"./Rectangle-BRFKiO0e.js";import"./util-Dxo8gN5i.js";import"./Sector-BXr7Jb9R.js";const Lt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},wt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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

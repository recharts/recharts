import{r as p,R as t}from"./iframe-YL_PP-H5.js";import{L as n}from"./LineChart-C4Y5FELv.js";import{R as s}from"./zIndexSlice-o_Jl1Ctz.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-CBwZCoLe.js";import{X as d}from"./XAxis-BxH3TZtJ.js";import{Y as y}from"./YAxis-DUkidt5Z.js";import{L as u}from"./Legend-l2jK_1WK.js";import{L as h}from"./Line-DOdieeyD.js";import{T as g}from"./Tooltip-Bs-9pSRS.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-BOOiVFMR.js";import"./resolveDefaultProps-B0tSW02r.js";import"./get-cmkoey9f.js";import"./axisSelectors-Dw_Mz6Hu.js";import"./redux-toolkit.esm-DNbf2XK8.js";import"./index-CjpWKSVx.js";import"./index-D6wf5sSY.js";import"./polarAxisSelectors-D02YtfXO.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DJbSUCWJ.js";import"./index-Dbh-3tEP.js";import"./index-BNsGIccR.js";import"./renderedTicksSlice-CPkPmtwf.js";import"./index-oIggyM64.js";import"./fillDefinitions-DaFeBWfD.js";import"./CartesianChart-Bp-JkeVK.js";import"./chartDataContext-DQuQmbIQ.js";import"./CategoricalChart-CsCSFqJf.js";import"./CartesianAxis-C4l7UGlq.js";import"./Layer-A6O24vVi.js";import"./Text-DpYX2Y7U.js";import"./ZIndexLayer-GPN48Rn9.js";import"./Label-CG-lSyxE.js";import"./types-BFtAwCKs.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./Symbols-CS6I9NHa.js";import"./symbol-BxcplN43.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-C0VhogHh.js";import"./uniqBy-WKgWSWkz.js";import"./iteratee-D0peAXlB.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-B05c-6Xy.js";import"./Curve-CpaufJAs.js";import"./step-CEd-fObd.js";import"./useZoomAwareAnimation-CjB_oD6F.js";import"./dataEntryStyles-htO4cNd7.js";import"./ActivePoints-EAka79GY.js";import"./Dot-8PDsIlUS.js";import"./activeStyles-CwMfwsK0.js";import"./useAnimationId-JZiSQk5y.js";import"./ErrorBarContext-mm8RkKec.js";import"./SetGraphicalItem-DoVSHjTh.js";import"./ActiveShapeUtils-Cp55-W_J.js";import"./useEffectiveDataKey-DNdBFgb_.js";import"./Cross-DGwZhJO7.js";import"./Rectangle-C1GTUc8n.js";import"./util-Dxo8gN5i.js";import"./Sector-EBMaBdoU.js";const wt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},xt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(m=(i=e.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};export{e as ToggleBetweenDataKeys,xt as __namedExportsOrder,wt as default};

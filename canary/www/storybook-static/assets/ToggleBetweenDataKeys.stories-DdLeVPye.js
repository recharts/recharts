import{r as p,R as t}from"./iframe-C-T4iXIq.js";import{L as n}from"./LineChart-DfCoGJLh.js";import{R as s}from"./zIndexSlice-OeY4egto.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-BFukmqjD.js";import{X as d}from"./XAxis-C_ThF_v1.js";import{Y as y}from"./YAxis-WvUDdKnD.js";import{L as u}from"./Legend-TPtUrxfY.js";import{L as h}from"./Line-DuAASxyA.js";import{T as g}from"./Tooltip-BPqf83ky.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-CXy24G8O.js";import"./resolveDefaultProps-Cegz2Mip.js";import"./get-cmkoey9f.js";import"./axisSelectors-Bzq4z5Ia.js";import"./redux-toolkit.esm-C48PnOmm.js";import"./index-Cz7hdPIF.js";import"./index-DeBWm_Jz.js";import"./polarAxisSelectors-CyM-Qa5u.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BvXiNdFa.js";import"./index-3dJl6oyJ.js";import"./index-Cm4OMQnl.js";import"./renderedTicksSlice-BNi4GYX_.js";import"./index-D5x_492X.js";import"./fillDefinitions-CmYwYQB0.js";import"./CartesianChart-CGm55Fdi.js";import"./chartDataContext-c38AbvjC.js";import"./CategoricalChart-DAImXQ5P.js";import"./CartesianAxis-CB9mOkTq.js";import"./Layer-CM56TElF.js";import"./Text-Dz3u7fH_.js";import"./ZIndexLayer-zOAXT7Uv.js";import"./Label-CRUuRLyQ.js";import"./types-IjEUC93m.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./Symbols-DTimP2h_.js";import"./symbol-CKODqStz.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-BBlEMqw3.js";import"./uniqBy-CkcCxMlR.js";import"./iteratee-g_bUdjto.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-Cuy2xAxA.js";import"./Curve-DgR0EfXl.js";import"./step-DtrhuG3-.js";import"./useZoomAwareAnimation-CXbE0FQ8.js";import"./dataEntryStyles-UDWDgneh.js";import"./ActivePoints-BzjVrfz0.js";import"./Dot-RmnDUBlH.js";import"./activeStyles-Db3OfZNe.js";import"./useAnimationId-CNFxS5Q_.js";import"./ErrorBarContext-DkwHiG3E.js";import"./SetGraphicalItem-CSnxZBV5.js";import"./ActiveShapeUtils-fhmi984_.js";import"./useEffectiveDataKey-B3vIXMnQ.js";import"./Cross-BifZtQqG.js";import"./Rectangle-E8M_rtYK.js";import"./util-Dxo8gN5i.js";import"./Sector-CKhI1WU1.js";const wt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},xt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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

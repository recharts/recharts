import{r as p,R as t}from"./iframe-DF1Q3x1o.js";import{L as n}from"./LineChart-CbJ7JGuU.js";import{R as s}from"./zIndexSlice-oiyVUOqB.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-BmzlinnS.js";import{X as d}from"./XAxis-CvupyN7D.js";import{Y as y}from"./YAxis-DzvfisEN.js";import{L as u}from"./Legend-cm3wF78P.js";import{L as h}from"./Line-eUTi_iWF.js";import{T as g}from"./Tooltip-DINgshOH.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-CjlYmymF.js";import"./resolveDefaultProps-CpJgX_s3.js";import"./get-DkFe6FfX.js";import"./axisSelectors-BU7H0wBM.js";import"./redux-toolkit.esm-CxbCpZ-b.js";import"./index-B5MtOvdU.js";import"./index-BhSfkske.js";import"./viewport-BgcJCGYP.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-bbrzqV2B.js";import"./index-B9CVoIY6.js";import"./renderedTicksSlice-CDknNQz1.js";import"./index-GInvtDBq.js";import"./fillDefinitions-uUVGEANC.js";import"./CartesianChart-CO6yCT0y.js";import"./chartDataContext-DTdOGR52.js";import"./CategoricalChart-vjj6AyY0.js";import"./getTicks-Ckga1Uux.js";import"./Text-Xz3CCXFI.js";import"./ZIndexLayer-CY40Bt-a.js";import"./CartesianAxis-Bl6Ermxa.js";import"./tags-1ets24TJ.js";import"./Layer-C4Z2nVZV.js";import"./Label-DxcElzn6.js";import"./types-6GWKGlZC.js";import"./zoomAnimationRegistry-DQcHpee-.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-CktCFtrr.js";import"./symbol-Cx-i_9Mk.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./Curve-DaNfDEha.js";import"./step-DgmXuU0c.js";import"./useAnimationId-Bjj330Zu.js";import"./dataEntryStyles-DQXv0YSL.js";import"./ActivePoints-KBh4XfmM.js";import"./Dot-DSLiZRAs.js";import"./activeStyles-DLqIXYEE.js";import"./ErrorBarContext-BDYUl74x.js";import"./SetGraphicalItem-_xBhUG73.js";import"./useIsDotOffScreen-9007JDra.js";import"./ActiveShapeUtils-BLP-dgyN.js";import"./useEffectiveDataKey-CCbA0fo_.js";import"./Cross-BuVXr-rF.js";import"./Rectangle-CA2V-kDN.js";import"./util-Dxo8gN5i.js";import"./Sector-Dr04IW8f.js";const wt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},xt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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

import{r as p,R as t}from"./iframe--DsuA8we.js";import{L as n}from"./LineChart-iWag_bgL.js";import{R as s}from"./zIndexSlice-DeolDbkW.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-MSLWwJh3.js";import{X as d}from"./XAxis-DilDC2VP.js";import{Y as y}from"./YAxis-CmM42ySO.js";import{L as u}from"./Legend-DjPYfzgE.js";import{L as h}from"./Line-yWg_tUoA.js";import{T as g}from"./Tooltip-BCq1cSOL.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-7T6Xpqqi.js";import"./resolveDefaultProps-DgPBpJdW.js";import"./get-cmkoey9f.js";import"./axisSelectors-CimkkmBG.js";import"./redux-toolkit.esm-DgHeTGfL.js";import"./index-boW6wX-Y.js";import"./index-79AMz95e.js";import"./polarAxisSelectors-DX3x5WXm.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-B6DmXYlu.js";import"./index-B7Vr9s4s.js";import"./index-BECvgV1W.js";import"./renderedTicksSlice-Dfv3guMu.js";import"./index-2k5LRUgi.js";import"./fillDefinitions-BchCuhew.js";import"./CartesianChart-BRBgJiGX.js";import"./chartDataContext-CKGo_OJS.js";import"./CategoricalChart-BbTzq1A3.js";import"./CartesianAxis-BjT8yFxZ.js";import"./Layer-u2pcuxJ9.js";import"./Text-BGnsH_xF.js";import"./ZIndexLayer-BjJzFe0F.js";import"./Label-ec-Tk8zz.js";import"./types-CF4tD60p.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-qlOYPnZ6.js";import"./symbol-BiEVTujK.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-mQVKxjql.js";import"./uniqBy-l7ASEH2k.js";import"./iteratee-JEjRPrrF.js";import"./isArguments-B17H6Pa6.js";import"./getRadiusAndStrokeWidthFromDot-bXBt6N62.js";import"./Curve-BddwsN1z.js";import"./step-DIw5QiRL.js";import"./useZoomAwareAnimation-XiW9nHiI.js";import"./useAnimationId-DkDYWFs9.js";import"./dataEntryStyles-BKY6Vc7I.js";import"./ActivePoints-B2Zg8g0D.js";import"./Dot-DvF-Nqyf.js";import"./activeStyles-qj3xyEPJ.js";import"./ErrorBarContext-ClNoicVr.js";import"./SetGraphicalItem-BqREqaJc.js";import"./ActiveShapeUtils-CcAlL5K0.js";import"./useEffectiveDataKey-Bgutl-q6.js";import"./Cross-CGUAC7UR.js";import"./Rectangle-CbH7LpLy.js";import"./util-Dxo8gN5i.js";import"./Sector-BYMDXkI1.js";const Lt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},wt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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

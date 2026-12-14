import{r as p,R as t}from"./iframe-B4VaDLo7.js";import{L as m}from"./LineChart-V8Q5bYUx.js";import{R as s}from"./zIndexSlice-Bazk8ZMh.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-B7L89um6.js";import{X as d}from"./XAxis--b8Ez9nY.js";import{Y as y}from"./YAxis-D_H5RAR_.js";import{L as u}from"./Legend-DfVv0HBK.js";import{L as h}from"./Line-Cq-tBg75.js";import{T as g}from"./Tooltip-DB7bK7Ad.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-6gobJBhS.js";import"./resolveDefaultProps-6Hri0rmP.js";import"./get-DkFe6FfX.js";import"./axisSelectors-Df4OKw-z.js";import"./redux-toolkit.esm-6WEJQ0Ak.js";import"./index-DFNh3km4.js";import"./index-Cmv5wrmC.js";import"./polarAxisSelectors-DVrhcgKF.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CHToGO6S.js";import"./index-p-9XVVvU.js";import"./renderedTicksSlice-B-5rRkbA.js";import"./index-CtlU75i6.js";import"./fillDefinitions-DmLcJXof.js";import"./CartesianChart-BCrTHizp.js";import"./chartDataContext-iHVBmXM2.js";import"./CategoricalChart-wla3esYU.js";import"./CartesianAxis-DNvPG37n.js";import"./tags-1ets24TJ.js";import"./Layer-CqRf6enH.js";import"./Text-DpXmF8v7.js";import"./ZIndexLayer-_yh5gUIz.js";import"./Label-B6aV7KtY.js";import"./types-NHnJbH7d.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-cNvqKZpS.js";import"./symbol-CmDu2cpo.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./getRadiusAndStrokeWidthFromDot-DTRGEJq0.js";import"./Curve-h_weDfID.js";import"./step-DQesIPKW.js";import"./useAnimationId-BFssd95Z.js";import"./dataEntryStyles-CZ505khy.js";import"./ActivePoints-CNNnsTgJ.js";import"./Dot-Ddl7hJLu.js";import"./activeStyles-cMcUsuRo.js";import"./ErrorBarContext-Dh3KFoxM.js";import"./SetGraphicalItem-CV67XRAC.js";import"./ActiveShapeUtils-DfxMDZs-.js";import"./useEffectiveDataKey-AecVoexH.js";import"./Cross-BfGZEdDo.js";import"./Rectangle-YTjQ6djr.js";import"./util-Dxo8gN5i.js";import"./Sector-oijkvWVp.js";const Ct={component:m,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(m,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},Et=["ToggleBetweenDataKeys"];var a,i,n;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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

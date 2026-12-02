import{r as p,R as t}from"./iframe-CF5XyI75.js";import{L as n}from"./LineChart-Dycgn2U5.js";import{R as s}from"./zIndexSlice-CfrmGIeL.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-wUAOHTYz.js";import{X as d}from"./XAxis-Djp9JdQn.js";import{Y as y}from"./YAxis-DMkJDIGQ.js";import{L as u}from"./Legend-Cwb02spn.js";import{L as h}from"./Line-Nc4_tYHJ.js";import{T as g}from"./Tooltip-BuJWeMG-.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-C0TwWZGX.js";import"./resolveDefaultProps-BMsIP2S6.js";import"./get-cmkoey9f.js";import"./axisSelectors-DOx5VTS_.js";import"./redux-toolkit.esm-ESRbyCM1.js";import"./index-NFvLwr7T.js";import"./index-BLYVAxgf.js";import"./polarAxisSelectors-DaPeXlce.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-CWBo5wWc.js";import"./index-BbzB167O.js";import"./index-DcMF2teG.js";import"./renderedTicksSlice-CYd15fzz.js";import"./index-Drn2wu1D.js";import"./fillDefinitions-kwwI7QDD.js";import"./CartesianChart-TKw9U7KK.js";import"./chartDataContext-Obn8tbtj.js";import"./CategoricalChart-U2CAnpjK.js";import"./CartesianAxis-DA0p1iMB.js";import"./Layer-hnVGZR9e.js";import"./Text-D55MujJ5.js";import"./ZIndexLayer-Bqnx97DK.js";import"./Label-CBzxLBfr.js";import"./types-V6DEH4uW.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./Symbols-ChKPAoQT.js";import"./symbol-Du9i6XtK.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-BZf4-rEy.js";import"./uniqBy-eJ7v-S1q.js";import"./iteratee-CN3kJSjZ.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-DvGNgLrk.js";import"./Curve-CGQPy5Gc.js";import"./step-CxESgOY9.js";import"./useZoomAwareAnimation-Bad01wV9.js";import"./dataEntryStyles-C0Sjrwtk.js";import"./ActivePoints-C7IX_AFy.js";import"./Dot-UuY9XIID.js";import"./activeStyles-BfQERbuF.js";import"./useAnimationId-CLkGj-D_.js";import"./ErrorBarContext-GcG1XJAv.js";import"./SetGraphicalItem-UwIJEjn1.js";import"./ActiveShapeUtils-CivWTDfY.js";import"./useEffectiveDataKey-BVjkEsr5.js";import"./Cross-lNdOhvgh.js";import"./Rectangle-Cw7mds1g.js";import"./util-Dxo8gN5i.js";import"./Sector-12if7HFQ.js";const wt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},xt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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

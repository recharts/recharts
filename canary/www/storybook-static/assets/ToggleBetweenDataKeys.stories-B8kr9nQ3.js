import{r as p,R as t}from"./iframe-f0HxxrqW.js";import{L as n}from"./LineChart-DWNfvm_3.js";import{R as s}from"./zIndexSlice-BTVUmKeU.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-DSikvjle.js";import{X as d}from"./XAxis-Dq8TLvDM.js";import{Y as y}from"./YAxis-Ce5ytj1W.js";import{L as u}from"./Legend-Z0g3YjGS.js";import{L as h}from"./Line-BkTx3cFN.js";import{T as g}from"./Tooltip-3TZ3PCWy.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-5XSQkfl4.js";import"./resolveDefaultProps-BRr6-teP.js";import"./get-cmkoey9f.js";import"./axisSelectors-BUtUTV9K.js";import"./redux-toolkit.esm-D2Xbvp-V.js";import"./index-DrNcpe6Q.js";import"./index-B8Lg6NNm.js";import"./polarAxisSelectors-BKJl6NwQ.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BNyhd-wt.js";import"./index-CWyAWiiY.js";import"./index-BP74Nn7S.js";import"./renderedTicksSlice-CEljSRD4.js";import"./index-BwChqF0G.js";import"./fillDefinitions-BAy4h8v8.js";import"./CartesianChart-DxWP8pZj.js";import"./chartDataContext-DRjEOACc.js";import"./CategoricalChart-6BHWZPJt.js";import"./CartesianAxis-Dkr9O1Oy.js";import"./Layer-CwPlipjg.js";import"./Text-xeMH39xZ.js";import"./ZIndexLayer-BXLg0_J2.js";import"./Label-pbaHi5f-.js";import"./types-BKUbPqL9.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./Symbols-DzPG1Cv4.js";import"./symbol-DXkpMofQ.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-BMDLj-mk.js";import"./uniqBy-gVHuo93y.js";import"./iteratee-BDNX3sSD.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-BkF81YqF.js";import"./Curve-C6xhgOnw.js";import"./step-DdbdCXaG.js";import"./useZoomAwareAnimation-Bu6H6zhx.js";import"./dataEntryStyles-CoU7Z17r.js";import"./ActivePoints-BjMhQTvQ.js";import"./Dot-DagspBBc.js";import"./activeStyles-grvlLVUo.js";import"./useAnimationId-DQWnEbjO.js";import"./ErrorBarContext-ZdEeHHEf.js";import"./SetGraphicalItem-DYYQKq1K.js";import"./ActiveShapeUtils-DXrAzLGt.js";import"./useEffectiveDataKey-BfQ57glJ.js";import"./Cross-VGk4jdGW.js";import"./Rectangle-CIopvz9H.js";import"./util-Dxo8gN5i.js";import"./Sector-CfvYXxXs.js";const wt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},xt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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

import{r as p,R as t}from"./iframe-CQuaaQSv.js";import{L as n}from"./LineChart-DreIyCOP.js";import{R as s}from"./zIndexSlice-C5I-uEoH.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-_5Dm3xch.js";import{X as d}from"./XAxis-BuuOQkq9.js";import{Y as y}from"./YAxis-wxb4Z8tl.js";import{L as u}from"./Legend-01saG-X7.js";import{L as h}from"./Line-B5IsELgn.js";import{T as g}from"./Tooltip-Cv1tn1r6.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-Dwz3ECS1.js";import"./resolveDefaultProps-Dprj5PkH.js";import"./get-cmkoey9f.js";import"./axisSelectors-BJIIFl54.js";import"./redux-toolkit.esm-pvC8BMuV.js";import"./index-Bem2MteB.js";import"./index-Cwr4otIo.js";import"./polarAxisSelectors-CGtyaYM2.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BbHLbzU6.js";import"./index-CzxOIivO.js";import"./index-DUk2H0h2.js";import"./renderedTicksSlice-wbpwCAkG.js";import"./index-ShFesvcg.js";import"./fillDefinitions-DBX3Yw5f.js";import"./CartesianChart-DjBIsyA2.js";import"./chartDataContext-jpYIoNkJ.js";import"./CategoricalChart-DhRBBf0O.js";import"./CartesianAxis-D9yAbVjh.js";import"./Layer-GLRo6Owp.js";import"./Text-C8B-NUiD.js";import"./ZIndexLayer-eVgYGXZX.js";import"./Label-C3fvmerU.js";import"./types-owfhHpOI.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./Symbols-CIeAZCS1.js";import"./symbol-ML8ApK38.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-6tx0w3D1.js";import"./uniqBy-eCW0OH5U.js";import"./iteratee-D0wbOwht.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-CO3CkPcv.js";import"./Curve-DfIS4ImX.js";import"./step-FQ1TZDPI.js";import"./useZoomAwareAnimation-7qGZkiyF.js";import"./dataEntryStyles-CCzpohsb.js";import"./ActivePoints-Buh4mopN.js";import"./Dot-DXg1Zydw.js";import"./activeStyles-Bu2Fpkow.js";import"./useAnimationId-CVfQoKGE.js";import"./ErrorBarContext-CfiGMsix.js";import"./SetGraphicalItem-C7m07YTX.js";import"./ActiveShapeUtils-Cy83hYLz.js";import"./useEffectiveDataKey-D3qaHpoL.js";import"./Cross-CBSqdUah.js";import"./Rectangle-Bfk_E7kq.js";import"./util-Dxo8gN5i.js";import"./Sector-EJBKs7-e.js";const wt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},xt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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

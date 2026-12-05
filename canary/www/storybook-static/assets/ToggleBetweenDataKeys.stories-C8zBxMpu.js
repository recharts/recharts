import{r as p,R as t}from"./iframe-nMiacrs8.js";import{L as n}from"./LineChart-qdeME9_B.js";import{R as s}from"./zIndexSlice-DmNif1nc.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-Dzx7q-bh.js";import{X as d}from"./XAxis-CwvxB25c.js";import{Y as y}from"./YAxis-Dx_ICVhZ.js";import{L as u}from"./Legend-B8-yqRAa.js";import{L as h}from"./Line-DeDKeMno.js";import{T as g}from"./Tooltip-BVvYtKxf.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-DBxIDg8D.js";import"./resolveDefaultProps-DNqNggf1.js";import"./get-cmkoey9f.js";import"./axisSelectors-DF6nGvTu.js";import"./redux-toolkit.esm-D_visZsY.js";import"./index-KWFbczgo.js";import"./index-BbFbRb-9.js";import"./polarAxisSelectors-BCN89SJz.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-D5zv6BWw.js";import"./index-CNiDvWDF.js";import"./index-rlJj8uS8.js";import"./renderedTicksSlice-7dIkrhnY.js";import"./index-Bt8EkSCk.js";import"./fillDefinitions-ClGQXH1I.js";import"./CartesianChart-DKDCiAj8.js";import"./chartDataContext-BN-foa7Q.js";import"./CategoricalChart-By-hhAZN.js";import"./CartesianAxis-CJN_j_W5.js";import"./Layer-COUlLs1Q.js";import"./Text-qNj986oQ.js";import"./ZIndexLayer-Cb9mrKBm.js";import"./Label-CysQ4fLE.js";import"./types-ByY2ZBHu.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./Symbols-CCT8z2H9.js";import"./symbol-CCArJhZR.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Dntldwse.js";import"./uniqBy-CIydOx1o.js";import"./iteratee-rDX0sJ-7.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-BJMfbDHa.js";import"./Curve-MeQKKqa9.js";import"./step-Lhe8R-Uy.js";import"./useZoomAwareAnimation-BUdmiq1U.js";import"./dataEntryStyles-5N1G6fKS.js";import"./ActivePoints-CggwPFk5.js";import"./Dot-CGlp1HwF.js";import"./activeStyles-DE-oLPhi.js";import"./useAnimationId-D4fEngn0.js";import"./ErrorBarContext-DEZTjdse.js";import"./SetGraphicalItem-Da3mBp-n.js";import"./ActiveShapeUtils-iIiAWcXW.js";import"./useEffectiveDataKey-B_IjXCEy.js";import"./Cross-D3rNJOdT.js";import"./Rectangle-DNICVJya.js";import"./util-Dxo8gN5i.js";import"./Sector-YpARyfVE.js";const wt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},xt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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

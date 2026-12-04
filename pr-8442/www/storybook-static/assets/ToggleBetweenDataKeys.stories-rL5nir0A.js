import{r as p,R as t}from"./iframe-0HjqKS0h.js";import{L as n}from"./LineChart-BWY8CG5t.js";import{R as s}from"./zIndexSlice-BQ_O_RFp.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-OvQDR39b.js";import{X as d}from"./XAxis-BQ7FkAZq.js";import{Y as y}from"./YAxis-DtBtO1iP.js";import{L as u}from"./Legend-BtGPITLn.js";import{L as h}from"./Line-EaYx4ZIY.js";import{T as g}from"./Tooltip-BQKgqN7E.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-CzPgv8Af.js";import"./resolveDefaultProps-JXHKzV3B.js";import"./get-cmkoey9f.js";import"./axisSelectors-BQDi_nlt.js";import"./redux-toolkit.esm-VxZ48yk8.js";import"./index-DzF81kah.js";import"./index-4sGUrK4U.js";import"./polarAxisSelectors-BJakT1U2.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BxfhH3Mf.js";import"./index--l-DTrnD.js";import"./index-BOTxGnpf.js";import"./renderedTicksSlice-CuiZab8b.js";import"./index-CPKGKlXX.js";import"./fillDefinitions-CNopHVpq.js";import"./CartesianChart-BCdBlz16.js";import"./chartDataContext-BdttoquR.js";import"./CategoricalChart-D-pVtzT6.js";import"./CartesianAxis-DiOXKMNG.js";import"./Layer-DlCWLBL8.js";import"./Text-ZGCOILcP.js";import"./ZIndexLayer-zhe-uwUK.js";import"./Label-DJa2TODg.js";import"./types-BrIIi7bn.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./Symbols-BLnjTlNm.js";import"./symbol-K5Zdsukl.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-CeqoaP8o.js";import"./uniqBy-BUOzp5Tf.js";import"./iteratee-gT87PB07.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-iQ7ohJrC.js";import"./Curve-Bkh1c3J3.js";import"./step-Bxn-Y1yq.js";import"./useZoomAwareAnimation-RqSGrh4F.js";import"./dataEntryStyles-B-GBRQrf.js";import"./ActivePoints-QJcoyZwE.js";import"./Dot-FRNkTLJ_.js";import"./activeStyles-Cwl1MzXv.js";import"./useAnimationId-CF__9mLW.js";import"./ErrorBarContext-Chwmbz4I.js";import"./SetGraphicalItem-BpSORNfa.js";import"./ActiveShapeUtils-DNOOZcRR.js";import"./useEffectiveDataKey-Ctim1ENV.js";import"./Cross-C6rQ5Sk7.js";import"./Rectangle-14cTNLgv.js";import"./util-Dxo8gN5i.js";import"./Sector-BX-ogDjI.js";const wt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},xt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
